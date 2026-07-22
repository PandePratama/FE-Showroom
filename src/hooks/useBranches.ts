"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface BranchData {
    id: number;
    code: string;
    name: string;
    address: string | null;
    city: string;
    province: string;
    postal_code: string | null;
    latitude: number | null;
    longitude: number | null;
    google_maps: string | null;
    phone: string | null;
    email: string | null;
    image_url: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface CreateBranchPayload {
    code: string;
    name: string;
    city: string;
    province: string;
    address?: string;
    postal_code?: string;
    latitude?: number;
    longitude?: number;
    google_maps?: string;
    phone?: string;
    email?: string;
    is_active?: boolean;
}

export interface UpdateBranchPayload {
    code?: string;
    name?: string;
    city?: string;
    province?: string;
    address?: string;
    postal_code?: string;
    latitude?: number;
    longitude?: number;
    google_maps?: string;
    phone?: string;
    email?: string;
    is_active?: boolean;
}

export interface BranchesResponse {
    branches: BranchData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchBranches: (page?: number, perPage?: number) => Promise<void>;
    getBranchById: (id: string | number) => Promise<BranchData | null>;
    createBranch: (formData: FormData) => Promise<BranchData>;
    updateBranch: (id: string | number, formData: FormData) => Promise<BranchData>;
    deleteBranch: (id: string | number) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";

async function multipartRequest<T>(endpoint: string, formData: FormData, method: "POST" | "PUT"): Promise<T> {
    formData.append("_method", method);
    const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        credentials: "include",
        body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data.data;
}

export function useBranches(): BranchesResponse {
    const [branches, setBranches] = useState<BranchData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchBranches = useCallback(async (pageNum = 1, limit = 10) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<BranchData[]>(
                `/branches?page=${pageNum}&per_page=${limit}`
            );

            if (response.success) {
                setBranches(response.data || []);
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
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch branches");
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getBranchById = useCallback(async (id: string | number): Promise<BranchData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<BranchData>(`/branches/${id}`);

            if (response.success && response.data) {
                return response.data;
            }
            return null;
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to fetch branch");
            setError(errorMessage);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createBranch = useCallback(
        async (formData: FormData): Promise<BranchData> => {
            setIsLoading(true);
            setError(null);
            try {
                const result = await multipartRequest<BranchData>("/branches", formData, "POST");
                await fetchBranches(page, per_page);
                return result;
            } catch (err) {
                const msg = err instanceof Error ? err.message : "Failed to create branch";
                setError(msg);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        [fetchBranches, page, per_page]
    );

    const updateBranch = useCallback(
        async (id: string | number, formData: FormData): Promise<BranchData> => {
            setIsLoading(true);
            setError(null);
            try {
                const result = await multipartRequest<BranchData>(`/branches/${id}`, formData, "PUT");
                setBranches((prev) => prev.map((b) => (b.id === id ? result : b)));
                return result;
            } catch (err) {
                const msg = err instanceof Error ? err.message : "Failed to update branch";
                setError(msg);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    const deleteBranch = useCallback(
        async (id: string | number) => {
            setIsLoading(true);
            setError(null);
            try {
                await apiClient.delete(`/branches/${id}`);
                setBranches((prevBranches) => prevBranches.filter((branch) => branch.id !== id));
                setTotal((prev) => prev - 1);
            } catch (err) {
                const errorMessage = err instanceof ApiError ? err.response.message : (err instanceof Error ? err.message : "Failed to delete branch");
                setError(errorMessage);
                throw err;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    useEffect(() => {
        fetchBranches(1, 10);
    }, [fetchBranches]);

    return {
        branches,
        total,
        page,
        per_page,
        last_page,
        isLoading,
        error,
        fetchBranches,
        getBranchById,
        createBranch,
        updateBranch,
        deleteBranch,
    };
}
