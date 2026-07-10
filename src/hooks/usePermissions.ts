"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface PermissionData {
    id: number;
    name: string;
    slug: string;
    description: string;
    roles?: string[];
    created_at: string;
    updated_at: string;
}

export interface CreatePermissionPayload {
    name: string;
    slug: string;
    description: string;
}

export interface UpdatePermissionPayload {
    name?: string;
    slug?: string;
    description?: string;
}

export interface PermissionsResponse {
    permissions: PermissionData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchPermissions: (page?: number, perPage?: number) => Promise<void>;
    getPermissionById: (id: string | number) => Promise<PermissionData | null>;
    createPermission: (payload: CreatePermissionPayload) => Promise<PermissionData>;
    updatePermission: (id: string | number, payload: UpdatePermissionPayload) => Promise<PermissionData>;
    deletePermission: (id: string | number) => Promise<void>;
}

export function usePermissions(): PermissionsResponse {
    const [permissions, setPermissions] = useState<PermissionData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPermissions = useCallback(async (pageNum = 1, limit = 10) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<PermissionData[]>(
                `/permissions?page=${pageNum}&per_page=${limit}`
            );

            if (response.success) {
                setPermissions(response.data || []);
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
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch permissions");
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getPermissionById = useCallback(async (id: string | number): Promise<PermissionData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<PermissionData>(`/permissions/${id}`);

            if (response.success && response.data) {
                return response.data;
            }
            return null;
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch permission");
            setError(errorMessage);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createPermission = useCallback(
        async (payload: CreatePermissionPayload): Promise<PermissionData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.post<PermissionData>("/permissions", payload);

                if (response.success && response.data) {
                    await fetchPermissions(page, per_page);
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to create permission");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        [fetchPermissions, page, per_page]
    );

    const updatePermission = useCallback(
        async (id: string | number, payload: UpdatePermissionPayload): Promise<PermissionData> => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiClient.put<PermissionData>(`/permissions/${id}`, payload);

                if (response.success && response.data) {
                    setPermissions((prevPermissions) =>
                        prevPermissions.map((permission) =>
                            permission.id === id ? response.data! : permission
                        )
                    );
                    return response.data;
                }

                throw new ApiError(response);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to update permission");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    const deletePermission = useCallback(
        async (id: string | number) => {
            setIsLoading(true);
            setError(null);
            try {
                await apiClient.delete(`/permissions/${id}`);
                setPermissions((prevPermissions) =>
                    prevPermissions.filter((permission) => permission.id !== id)
                );
                setTotal((prev) => prev - 1);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to delete permission");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    useEffect(() => {
        fetchPermissions(1, 10);
    }, [fetchPermissions]);

    return {
        permissions,
        total,
        page,
        per_page,
        last_page,
        isLoading,
        error,
        fetchPermissions,
        getPermissionById,
        createPermission,
        updatePermission,
        deletePermission,
    };
}
