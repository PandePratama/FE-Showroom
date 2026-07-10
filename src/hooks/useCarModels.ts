"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface CarModelData {
    id: string;
    uuid: string;
    brand_id: string | number;
    name: string;
    slug: string;
    brand?: {
        id: string;
        uuid: string;
        name: string;
        slug: string;
        logo?: string | null;
        is_active: boolean;
    };
    products_count?: number;
    created_at: string;
    updated_at: string;
}

export interface CreateCarModelPayload {
    brand_id: string | number;
    name: string;
    slug: string;
}

export interface UpdateCarModelPayload {
    brand_id?: string | number;
    name?: string;
    slug?: string;
}

export interface CarModelsResponse {
    carModels: CarModelData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchCarModels: (page?: number, perPage?: number, brandId?: string | number) => Promise<void>;
    getCarModelById: (id: string | number) => Promise<CarModelData | null>;
    createCarModel: (payload: CreateCarModelPayload) => Promise<CarModelData>;
    updateCarModel: (id: string | number, payload: UpdateCarModelPayload) => Promise<CarModelData>;
    deleteCarModel: (id: string | number) => Promise<void>;
}

export function useCarModels(): CarModelsResponse {
    const [carModels, setCarModels] = useState<CarModelData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCarModels = useCallback(async (pageNum = 1, limit = 10, brandId?: string | number) => {
        setIsLoading(true);
        setError(null);
        try {
            let endpoint = `/car-models?page=${pageNum}&per_page=${limit}`;
            if (brandId) endpoint += `&brand_id=${brandId}`;

            const response = await apiClient.get<CarModelData[]>(endpoint);

            if (response.success) {
                setCarModels(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch car models");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getCarModelById = useCallback(async (id: string | number): Promise<CarModelData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<CarModelData>(`/car-models/${id}`);
            if (response.success && response.data) return response.data;
            return null;
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch car model");
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createCarModel = useCallback(async (payload: CreateCarModelPayload): Promise<CarModelData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.post<CarModelData>("/car-models", payload);
            if (response.success && response.data) {
                await fetchCarModels(page, per_page);
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to create car model";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [fetchCarModels, page, per_page]);

    const updateCarModel = useCallback(async (id: string | number, payload: UpdateCarModelPayload): Promise<CarModelData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.put<CarModelData>(`/car-models/${id}`, payload);
            if (response.success && response.data) {
                setCarModels((prev) => prev.map((m) => (m.uuid === id || m.id === id ? response.data! : m)));
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to update car model";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteCarModel = useCallback(async (id: string | number) => {
        setIsLoading(true);
        setError(null);
        try {
            await apiClient.delete(`/car-models/${id}`);
            setCarModels((prev) => prev.filter((m) => m.uuid !== id && m.id !== id));
            setTotal((prev) => prev - 1);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to delete car model";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchCarModels(1, 10); }, [fetchCarModels]);

    return {
        carModels, total, page, per_page, last_page, isLoading, error,
        fetchCarModels, getCarModelById, createCarModel, updateCarModel, deleteCarModel,
    };
}
