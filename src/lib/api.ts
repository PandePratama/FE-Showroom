const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface PaginationMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    meta?: PaginationMeta;
    errors?: Record<string, string[]>;
}

export class ApiError extends Error {
    response: ApiResponse<unknown>;

    constructor(response: ApiResponse<unknown>) {
        super(response.message || "API Error");
        this.response = response;
        this.name = "ApiError";
    }
}

class ApiClient {
    private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
        const res = await fetch(`${API_URL}${endpoint}`, {
            credentials: "include",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
                ...options.headers,
            },
            ...options,
        });

        const contentType = res.headers.get("content-type");
        let data: ApiResponse<T>;

        if (res.status === 204 || !contentType?.includes("application/json")) {
            data = {
                success: res.ok,
                message: "Operation successful",
                data: null as unknown as T,
            };
        } else {
            try {
                data = await res.json();
            } catch {
                data = {
                    success: res.ok,
                    message: "Operation successful",
                    data: null as unknown as T,
                };
            }
        }

        if (!res.ok) {
            if (res.status === 401 && typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
                window.location.href = "/login";
            }
            throw new ApiError(data);
        }

        return data;
    }

    async get<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { method: "GET" });
    }

    async post<T>(endpoint: string, payload?: unknown): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "POST",
            body: payload ? JSON.stringify(payload) : undefined,
        });
    }

    async put<T>(endpoint: string, payload?: unknown): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "PUT",
            body: payload ? JSON.stringify(payload) : undefined,
        });
    }

    async patch<T>(endpoint: string, payload?: unknown): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "PATCH",
            body: payload ? JSON.stringify(payload) : undefined,
        });
    }

    async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { method: "DELETE" });
    }
}

export const apiClient = new ApiClient();
