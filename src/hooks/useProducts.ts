"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface ProductImage {
    id: number;
    uuid: string;
    image_url: string;
    path: string;
    is_primary: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface ProductData {
    id: string;
    uuid: string;
    branch_id: string | number;
    brand_id: string | number;
    car_model_id: string | number;
    sku: string;
    slug: string;
    title: string;
    year: number;
    color: string;
    transmission?: string;
    fuel_type?: string;
    engine?: string;
    engine_capacity?: number;
    mileage?: number;
    price: number;
    description?: string;
    featured: boolean;
    publish_status: string;
    published_at?: string | null;
    seo_title?: string | null;
    seo_description?: string | null;
    og_image?: string | null;
    canonical_url?: string | null;
    branch?: { id: number; code: string; name: string; city: string };
    brand?: { id: string; uuid: string; name: string; slug: string };
    car_model?: { id: string; uuid: string; name: string; slug: string };
    primary_image?: ProductImage | null;
    images?: ProductImage[];
    created_by?: { id: number; name: string };
    updated_by?: { id: number; name: string };
    created_at: string;
    updated_at: string;
}

export interface CreateProductPayload {
    branch_id: string | number;
    brand_id: string | number;
    car_model_id: string | number;
    sku: string;
    slug: string;
    title: string;
    year: number;
    color: string;
    transmission?: string;
    fuel_type?: string;
    engine?: string;
    engine_capacity?: number;
    mileage?: number;
    price: number;
    description?: string;
    featured?: boolean;
    publish_status?: string;
    seo_title?: string | null;
    seo_description?: string | null;
    og_image?: string | null;
    canonical_url?: string | null;
}

export interface UpdateProductPayload {
    branch_id?: string | number;
    brand_id?: string | number;
    car_model_id?: string | number;
    sku?: string;
    slug?: string;
    title?: string;
    year?: number;
    color?: string;
    transmission?: string;
    fuel_type?: string;
    engine?: string;
    engine_capacity?: number;
    mileage?: number;
    price?: number;
    description?: string;
    featured?: boolean;
    publish_status?: string;
    seo_title?: string | null;
    seo_description?: string | null;
    og_image?: string | null;
    canonical_url?: string | null;
}

export interface ProductsResponse {
    products: ProductData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchProducts: (page?: number, perPage?: number, filters?: Record<string, string | number | boolean>) => Promise<void>;
    getProductById: (uuid: string) => Promise<ProductData | null>;
    createProduct: (payload: CreateProductPayload) => Promise<ProductData>;
    updateProduct: (uuid: string, payload: UpdateProductPayload) => Promise<ProductData>;
    deleteProduct: (uuid: string) => Promise<void>;

    uploadImage: (productUuid: string, file: File, isPrimary?: boolean) => Promise<ProductImage>;
    deleteImage: (productUuid: string, imageUuid: string) => Promise<void>;
    setPrimaryImage: (imageUuid: string) => Promise<ProductImage>;
}

export function useProducts(): ProductsResponse {
    const [products, setProducts] = useState<ProductData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = useCallback(async (pageNum = 1, limit = 10, filters?: Record<string, string | number | boolean>) => {
        setIsLoading(true);
        setError(null);
        try {
            const params = new URLSearchParams();
            params.set("page", String(pageNum));
            params.set("per_page", String(limit));
            if (filters) {
                Object.entries(filters).forEach(([key, val]) => {
                    if (val !== undefined && val !== null && val !== "") {
                        params.set(key, String(val));
                    }
                });
            }

            const response = await apiClient.get<ProductData[]>(`/products?${params.toString()}`);

            if (response.success) {
                setProducts(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch products");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getProductById = useCallback(async (uuid: string): Promise<ProductData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<ProductData>(`/products/${uuid}`);
            if (response.success && response.data) return response.data;
            return null;
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch product");
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createProduct = useCallback(async (payload: CreateProductPayload): Promise<ProductData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.post<ProductData>("/products", payload);
            if (response.success && response.data) {
                await fetchProducts(page, per_page);
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to create product";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [fetchProducts, page, per_page]);

    const updateProduct = useCallback(async (uuid: string, payload: UpdateProductPayload): Promise<ProductData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.put<ProductData>(`/products/${uuid}`, payload);
            if (response.success && response.data) {
                setProducts((prev) => prev.map((p) => (p.uuid === uuid ? response.data! : p)));
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to update product";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteProduct = useCallback(async (uuid: string) => {
        setIsLoading(true);
        setError(null);
        try {
            await apiClient.delete(`/products/${uuid}`);
            setProducts((prev) => prev.filter((p) => p.uuid !== uuid));
            setTotal((prev) => prev - 1);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to delete product";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const uploadImage = useCallback(async (productUuid: string, file: File, isPrimary?: boolean): Promise<ProductImage> => {
        const formData = new FormData();
        formData.append("image", file);
        if (isPrimary !== undefined) formData.append("is_primary", isPrimary ? "1" : "0");

        const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";
        const res = await fetch(`${API_URL}/products/${productUuid}/images`, {
            method: "POST",
            credentials: "include",
            body: formData,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to upload image");
        return data.data;
    }, []);

    const deleteImage = useCallback(async (productUuid: string, imageUuid: string) => {
        await apiClient.delete(`/products/${productUuid}/images/${imageUuid}`);
    }, []);

    const setPrimaryImage = useCallback(async (imageUuid: string): Promise<ProductImage> => {
        const response = await apiClient.put<ProductImage>(`/products/images/${imageUuid}/primary`, {});
        if (response.success && response.data) return response.data;
        throw new ApiError(response);
    }, []);

    useEffect(() => { fetchProducts(1, 10); }, [fetchProducts]);

    return {
        products, total, page, per_page, last_page, isLoading, error,
        fetchProducts, getProductById, createProduct, updateProduct, deleteProduct,
        uploadImage, deleteImage, setPrimaryImage,
    };
}
