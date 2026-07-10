"use client";

import { useState, useCallback, useEffect } from "react";
import { apiClient, ApiError } from "@/lib/api";

export interface AuditLogData {
    id: number;
    uuid: string;
    user_id: number;
    user: { id: number; name: string; email: string };
    module: string;
    action: string;
    url: string;
    method: string;
    ip_address: string;
    user_agent: string;
    old_values: Record<string, unknown> | null;
    new_values: Record<string, unknown> | null;
    created_at: string;
}

export interface AuditLogsResponse {
    logs: AuditLogData[];
    total: number;
    page: number;
    per_page: number;
    last_page: number;
    isLoading: boolean;
    error: string | null;
    fetchLogs: (page?: number, perPage?: number, filters?: Record<string, string>) => Promise<void>;
}

export function useAuditLogs(): AuditLogsResponse {
    const [logs, setLogs] = useState<AuditLogData[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [per_page, setPer_page] = useState(20);
    const [last_page, setLast_page] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchLogs = useCallback(async (pageNum = 1, limit = 20, filters?: Record<string, string>) => {
        setIsLoading(true);
        setError(null);
        try {
            const params = new URLSearchParams();
            params.set("page", String(pageNum));
            params.set("per_page", String(limit));
            if (filters) {
                Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
            }

            const response = await apiClient.get<AuditLogData[]>(`/audit-logs?${params.toString()}`);
            if (response.success) {
                setLogs(response.data || []);
                setPage(pageNum);
                setPer_page(limit);
                if (response.meta) {
                    setTotal(response.meta.total);
                    setLast_page(response.meta.last_page);
                }
            }
        } catch (err) {
            setError(err instanceof ApiError ? err.response.message : "Failed to fetch audit logs");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchLogs(1, 20); }, [fetchLogs]);

    return { logs, total, page, per_page, last_page, isLoading, error, fetchLogs };
}
