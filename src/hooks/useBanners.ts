"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface BannerData {
    id: number;
    uuid: string;
    title: string;
    image_url: string;
    path: string;
    url?: string | null;
    publish_start?: string | null;
    publish_end?: string | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface BannersResponse {
    banners: BannerData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchBanners: (page?: number, perPage?: number) => Promise<void>;
    getBannerById: (uuid: string | number) => Promise<BannerData | null>;
    createBanner: (formData: FormData) => Promise<BannerData>;
    updateBanner: (uuid: string | number, formData: FormData) => Promise<BannerData>;
    deleteBanner: (uuid: string | number) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";

async function multipartRequest<T>(endpoint: string, formData: FormData, method: "POST" | "PUT"): Promise<BannerData> {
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

export function useBanners(): BannersResponse {
    const [banners, setBanners] = useState<BannerData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchBanners = useCallback(async (pageNum = 1, limit = 10) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<BannerData[]>(`/banners?page=${pageNum}&per_page=${limit}`);
            if (response.success) {
                setBanners(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch banners");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getBannerById = useCallback(async (uuid: string | number): Promise<BannerData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<BannerData>(`/banners/${uuid}`);
            if (response.success && response.data) return response.data;
            return null;
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch banner");
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createBanner = useCallback(async (formData: FormData): Promise<BannerData> => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await multipartRequest<BannerData>("/banners", formData, "POST");
            await fetchBanners(page, per_page);
            return result;
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to create banner";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [fetchBanners, page, per_page]);

    const updateBanner = useCallback(async (uuid: string | number, formData: FormData): Promise<BannerData> => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await multipartRequest<BannerData>(`/banners/${uuid}`, formData, "PUT");
            setBanners((prev) => prev.map((b) => (b.uuid === uuid ? result : b)));
            return result;
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to update banner";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteBanner = useCallback(async (uuid: string | number) => {
        setIsLoading(true);
        setError(null);
        try {
            await apiClient.delete(`/banners/${uuid}`);
            setBanners((prev) => prev.filter((b) => b.uuid !== uuid));
            setTotal((prev) => prev - 1);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to delete banner";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchBanners(1, 10); }, [fetchBanners]);

    return {
        banners, total, page, per_page, last_page, isLoading, error,
        fetchBanners, getBannerById, createBanner, updateBanner, deleteBanner,
    };
}
