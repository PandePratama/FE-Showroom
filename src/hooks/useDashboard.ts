"use client";

import { useState, useCallback } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface DashboardStats {
    total_brands: number;
    total_car_models: number;
    total_products: number;
    total_users: number;
    featured_products: number;
    products_by_status: Record<string, number>;
    products_by_brand: { brand: string; total: number }[];
    recent_products: {
        id: number;
        uuid: string;
        title: string;
        price: number;
        publish_status: string;
        brand: string;
        car_model: string;
        primary_image: string | null;
        created_at: string;
    }[];
}

export interface DashboardResponse {
    stats: DashboardStats | null;
    isLoading: boolean;
    error: string | null;
    fetchStats: () => Promise<void>;
}

export function useDashboard(): DashboardResponse {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<DashboardStats>("/dashboard/stats");
            if (response.success && response.data) {
                setStats(response.data);
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch dashboard stats");
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { stats, isLoading, error, fetchStats };
}
