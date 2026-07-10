"use client";

import { useState, useCallback } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface CompanyProfileData {
    id: number;
    uuid: string;
    company_name: string;
    about?: string;
    vision?: string;
    mission?: string;
    address?: string;
    email?: string;
    phone?: string;
    maps_embed?: string;
    logo_url?: string | null;
    logo_path?: string | null;
    favicon_url?: string | null;
    favicon_path?: string | null;
    created_at?: string;
    updated_at?: string;
}

export interface CompanyProfileResponse {
    profile: CompanyProfileData | null;
    isLoading: boolean;
    error: string | null;
    fetchProfile: () => Promise<void>;
    updateProfile: (formData: FormData) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";

export function useCompanyProfile(): CompanyProfileResponse {
    const [profile, setProfile] = useState<CompanyProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiClient.get<CompanyProfileData>("/company-profile");
            if (response.success && response.data) setProfile(response.data);
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch company profile");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateProfile = useCallback(async (formData: FormData) => {
        setIsLoading(true);
        setError(null);
        try {
            formData.append("_method", "PUT");
            const res = await fetch(`${API_URL}/company-profile`, {
                method: "POST",
                credentials: "include",
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to update profile");
            if (data.data) setProfile(data.data);
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to update company profile";
            setError(msg);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { profile, isLoading, error, fetchProfile, updateProfile };
}
