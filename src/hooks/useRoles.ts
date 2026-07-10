"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface RoleData {
    id: number;
    name: string;
    slug: string;
    description: string;
    permissions?: { id: number; name: string; slug: string }[];
    created_at: string;
    updated_at: string;
}

export interface CreateRolePayload {
    name: string;
    slug: string;
    description: string;
    permissions?: number[];
}

export interface UpdateRolePayload {
    name?: string;
    slug?: string;
    description?: string;
    permissions?: number[];
}

export interface RolesResponse {
    roles: RoleData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchRoles: (page?: number, perPage?: number) => Promise<void>;
    getRoleById: (id: string | number) => Promise<RoleData | null>;
    createRole: (payload: CreateRolePayload) => Promise<RoleData>;
    updateRole: (id: string | number, payload: UpdateRolePayload) => Promise<RoleData>;
    deleteRole: (id: string | number) => Promise<void>;
}

export function useRoles(): RolesResponse {
    const [roles, setRoles] = useState<RoleData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRoles = useCallback(async (pageNum = 1, limit = 10) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<RoleData[]>(
                `/roles?page=${pageNum}&per_page=${limit}`
            );

            if (response.success) {
                setRoles(response.data || []);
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
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch roles");
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getRoleById = useCallback(async (id: string | number): Promise<RoleData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<RoleData>(`/roles/${id}`);

            if (response.success && response.data) {
                return response.data;
            }
            return null;
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch role");
            setError(errorMessage);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createRole = useCallback(
        async (payload: CreateRolePayload): Promise<RoleData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.post<RoleData>("/roles", payload);

                if (response.success && response.data) {
                    await fetchRoles(page, per_page);
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to create role");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        [fetchRoles, page, per_page]
    );

    const updateRole = useCallback(
        async (id: string | number, payload: UpdateRolePayload): Promise<RoleData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.put<RoleData>(`/roles/${id}`, payload);

                if (response.success && response.data) {
                    setRoles((prevRoles) =>
                        prevRoles.map((role) => (role.id === id ? response.data! : role))
                    );
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to update role");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    const deleteRole = useCallback(
        async (id: string | number) => {
            setIsLoading(true);
            setError(null);
            try {
                await apiClient.delete(`/roles/${id}`);
                setRoles((prevRoles) => prevRoles.filter((role) => role.id !== id));
                setTotal((prev) => prev - 1);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to delete role");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    useEffect(() => {
        fetchRoles(1, 10);
    }, [fetchRoles]);

    return {
        roles,
        total,
        page,
        per_page,
        last_page,
        isLoading,
        error,
        fetchRoles,
        getRoleById,
        createRole,
        updateRole,
        deleteRole,
    };
}
