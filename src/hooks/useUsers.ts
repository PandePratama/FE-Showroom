"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface UserData {
    id: number;
    name: string;
    email: string;
    phone?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    roles?: {
        id: number;
        name: string;
    }[];
    branches?: {
        id: number;
        name: string;
    }[];
}

export interface CreateUserPayload {
    name: string;
    email: string;
    password: string;
    phone?: string;
    is_active?: boolean;
    roles?: number[];
    branches?: number[];
}

export interface UpdateUserPayload {
    name?: string;
    email?: string;
    password?: string;
    phone?: string;
    is_active?: boolean;
    roles?: number[];
    branches?: number[];
}

export interface UsersResponse {
    users: UserData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchUsers: (page?: number, perPage?: number, search?: string) => Promise<void>;
    getUserById: (id: string | number) => Promise<UserData | null>;
    createUser: (payload: CreateUserPayload) => Promise<UserData>;
    updateUser: (id: string | number, payload: UpdateUserPayload) => Promise<UserData>;
    deleteUser: (id: string | number) => Promise<void>;
}

export function useUsers(): UsersResponse {
    const [users, setUsers] = useState<UserData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async (pageNum = 1, limit = 10, search = "") => {
        setIsLoading(true);
        setError(null);
        try {
            let endpoint = `/users?page=${pageNum}&per_page=${limit}`;
            if (search) {
                endpoint += `&search=${encodeURIComponent(search)}`;
            }

            const response = await apiClient.get<UserData[]>(endpoint);

            if (response.success) {
                setUsers(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                } else {
                    setTotal(response.data?.length || 0);
                    setLast_page(1);
                }
            }
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch users");
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getUserById = useCallback(async (id: string | number): Promise<UserData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<UserData>(`/users/${id}`);

            if (response.success && response.data) {
                return response.data;
            }
            return null;
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch user");
            setError(errorMessage);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createUser = useCallback(
        async (payload: CreateUserPayload): Promise<UserData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.post<UserData>("/users", payload);

                if (response.success && response.data) {
                    await fetchUsers(page, per_page);
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to create user");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        [fetchUsers, page, per_page]
    );

    const updateUser = useCallback(
        async (id: string | number, payload: UpdateUserPayload): Promise<UserData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.put<UserData>(`/users/${id}`, payload);

                if (response.success && response.data) {
                    setUsers((prevUsers) =>
                        prevUsers.map((user) => (user.id === id ? response.data! : user))
                    );
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to update user");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    const deleteUser = useCallback(
        async (id: string | number) => {
            setIsLoading(true);
            setError(null);
            try {
                await apiClient.delete(`/users/${id}`);
                setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
                setTotal((prev) => prev - 1);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to delete user");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    useEffect(() => {
        fetchUsers(1, 10);
    }, [fetchUsers]);

    return {
        users,
        total,
        page,
        per_page,
        last_page,
        isLoading,
        error,
        fetchUsers,
        getUserById,
        createUser,
        updateUser,
        deleteUser,
    };
}
