"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface SettingData {
    id: number;
    uuid: string;
    key: string;
    value: string;
    type: string;
    is_public: boolean;
    created_at: string;
    updated_at: string;
}

export interface CreateSettingPayload {
    key: string;
    value: string;
    type?: string;
    is_public?: boolean;
}

export interface UpdateSettingPayload {
    value?: string;
    type?: string;
    is_public?: boolean;
}

export interface SettingsResponse {
    settings: SettingData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchSettings: (page?: number, perPage?: number) => Promise<void>;
    getSettingById: (uuid: string | number) => Promise<SettingData | null>;
    createSetting: (payload: CreateSettingPayload) => Promise<SettingData>;
    updateSetting: (uuid: string | number, payload: UpdateSettingPayload) => Promise<SettingData>;
    deleteSetting: (uuid: string | number) => Promise<void>;
}

export function useSettings(): SettingsResponse {
    const [settings, setSettings] = useState<SettingData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(10);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchSettings = useCallback(async (pageNum = 1, limit = 10) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<SettingData[]>(`/settings?page=${pageNum}&per_page=${limit}`);
            if (response.success) {
                setSettings(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch settings");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getSettingById = useCallback(async (uuid: string | number): Promise<SettingData | null> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<SettingData>(`/settings/${uuid}`);
            if (response.success && response.data) return response.data;
            return null;
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch setting");
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createSetting = useCallback(async (payload: CreateSettingPayload): Promise<SettingData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.post<SettingData>("/settings", payload);
            if (response.success && response.data) {
                await fetchSettings(page, per_page);
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to create setting";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, [fetchSettings, page, per_page]);

    const updateSetting = useCallback(async (uuid: string | number, payload: UpdateSettingPayload): Promise<SettingData> => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.put<SettingData>(`/settings/${uuid}`, payload);
            if (response.success && response.data) {
                setSettings((prev) => prev.map((s) => (s.uuid === uuid ? response.data! : s)));
                return response.data;
            }
            throw new ApiError(response);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to update setting";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteSetting = useCallback(async (uuid: string | number) => {
        setIsLoading(true);
        setError(null);
        try {
            await apiClient.delete(`/settings/${uuid}`);
            setSettings((prev) => prev.filter((s) => s.uuid !== uuid));
            setTotal((prev) => prev - 1);
        } catch (err) {
            const msg = err instanceof ApiError ? err.response.message : "Failed to delete setting";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchSettings(1, 10); }, [fetchSettings]);

    return {
        settings, total, page, per_page, last_page, isLoading, error,
        fetchSettings, getSettingById, createSetting, updateSetting, deleteSetting,
    };
}
