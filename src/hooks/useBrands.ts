"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface BrandData {
    id: string;
    uuid: string;
    name: string;
    slug: string;
    logo?: string | null;
    description?: string;
    is_active: boolean;
    products_count?: number;
    created_at: string;
    updated_at: string;
}

export interface CreateBrandPayload {
    name: string;
    slug: string;
    logo?: string | null;
    description?: string;
    is_active?: boolean;
}

export interface UpdateBrandPayload {
    name?: string;
    slug?: string;
    logo?: string | null;
    description?: string;
    is_active?: boolean;
}

export interface BrandsResponse {
    brands: BrandData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchBrands: (page?: number, perPage?: number, search?: string) => Promise<void>;
    getBrandById: (id: string | number) => Promise<BrandData | null>;
    createBrand: (payload: CreateBrandPayload) => Promise<BrandData>;
    updateBrand: (id: string | number, payload: UpdateBrandPayload) => Promise<BrandData>;
    deleteBrand: (id: string | number) => Promise<void>;
}

export function useBrands(): BrandsResponse {
    const [brands, setBrands] = useState<BrandData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchBrands = useCallback(async (pageNum = 1, limit = 10, search = "") => {
        setIsLoading(true);
        setError(null);
        try {
            let endpoint = `/brands?page=${pageNum}&per_page=${limit}`;
            if (search) endpoint += `&search=${encodeURIComponent(search)}`;

            const response = await apiClient.get<BrandData[]>(endpoint);

            if (response.success) {
                setBrands(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch brands");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getBrandById = useCallback(async (id: string | number): Promise<BrandData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<BrandData>(`/brands/${id}`);
            if (response.success && response.data) return response.data;
            return null;
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch brand");
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createBrand = useCallback(async (payload: CreateBrandPayload): Promise<BrandData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.post<BrandData>("/brands", payload);
            if (response.success && response.data) {
                await fetchBrands(page, per_page);
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to create brand";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [fetchBrands, page, per_page]);

    const updateBrand = useCallback(async (id: string | number, payload: UpdateBrandPayload): Promise<BrandData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.put<BrandData>(`/brands/${id}`, payload);
            if (response.success && response.data) {
                setBrands((prev) => prev.map((b) => (b.uuid === id || b.id === id ? response.data! : b)));
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to update brand";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteBrand = useCallback(async (id: string | number) => {
        setIsLoading(true);
        setError(null);
        try {
            await apiClient.delete(`/brands/${id}`);
            setBrands((prev) => prev.filter((b) => b.uuid !== id && b.id !== id));
            setTotal((prev) => prev - 1);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to delete brand";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchBrands(1, 10); }, [fetchBrands]);

    return {
        brands, total, page, per_page, last_page, isLoading, error,
        fetchBrands, getBrandById, createBrand, updateBrand, deleteBrand,
    };
}
