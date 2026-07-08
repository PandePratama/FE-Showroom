"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import ComponentCard from "@/components/common/ComponentCard";
import { usePermissions } from "@/hooks/usePermissions";

interface PermissionFormProps {
    mode: "create" | "edit";
    permissionId?: number;
}

export default function PermissionForm({ mode, permissionId }: PermissionFormProps) {
    const router = useRouter();
    const { getPermissionById, createPermission, updatePermission } = usePermissions();

    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // Fetch permission data on mount if in edit mode
    useEffect(() => {
        if (mode === "edit" && permissionId) {
            const fetchPermission = async () => {
                setIsFetching(true);
                try {
                    const permissionData = await getPermissionById(permissionId);
                    if (permissionData) {
                        setForm({
                            name: permissionData.name,
                            slug: permissionData.slug,
                            description: permissionData.description || "",
                        });
                    } else {
                        setError("Permission not found");
                    }
                } catch (err) {
                    const errorMessage = err instanceof Error ? err.message : "Failed to fetch permission";
                    setError(errorMessage);
                } finally {
                    setIsFetching(false);
                }
            };

            fetchPermission();
        }
    }, [mode, permissionId, getPermissionById]);

    // Auto-generate slug from name
    const generateSlug = (text: string) => {
        return text
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]/g, "");
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setForm((prev) => ({
            ...prev,
            name: value,
            slug: generateSlug(value),
        }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setForm((prev) => ({
            ...prev,
            slug: generateSlug(value),
        }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleDescriptionChange = (value: string) => {
        setForm((prev) => ({
            ...prev,
            description: value,
        }));
        setError(null);
        setSuccessMessage(null);
    };

    const validateForm = (): boolean => {
        if (!form.name.trim()) {
            setError("Nama permission tidak boleh kosong");
            return false;
        }

        if (!form.slug.trim()) {
            setError("Slug tidak boleh kosong");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);

        try {
            const payload = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                description: form.description.trim(),
            };

            if (mode === "create") {
                await createPermission(payload);
                alert("Permission berhasil dibuat");
                router.push("/user-management/permission");
            } else {
                if (!permissionId) {
                    setError("Permission ID not found");
                    return;
                }

                await updatePermission(permissionId, payload);
                setSuccessMessage("Permission updated successfully!");

                // Redirect after 1.5 seconds
                setTimeout(() => {
                    router.push("/user-management/permission");
                }, 1500);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : `Gagal ${mode} permission`;
            setError(errorMessage);
            console.error(`Error ${mode}ing permission:`, err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        router.back();
    };

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Permission" : "Form Edit Permission"}>
                <div className="flex items-center justify-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">Loading...</p>
                </div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Permission" : "Form Edit Permission"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* ERROR MESSAGE */}
                {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                        {error}
                    </div>
                )}

                {/* SUCCESS MESSAGE */}
                {successMessage && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300">
                        {successMessage}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* NAME */}
                    <div>
                        <Label htmlFor="name">
                            Name <span className="text-red-500">*</span>
                        </Label>

                        <Input
                            id="name"
                            type="text"
                            placeholder="e.g., Users Read, Users Create, Users Edit"
                            value={form.name}
                            onChange={handleNameChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Permission name will auto-generate the slug
                        </p>
                    </div>

                    {/* SLUG */}
                    <div>
                        <Label htmlFor="slug">
                            Slug <span className="text-red-500">*</span>
                        </Label>

                        <Input
                            id="slug"
                            type="text"
                            placeholder="e.g., users.read, users.create, users.edit"
                            value={form.slug}
                            onChange={handleSlugChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Unique identifier for the permission (auto-generated from name)
                        </p>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="md:col-span-2">
                        <Label htmlFor="description">Description</Label>

                        <TextArea
                            rows={4}
                            placeholder="Enter permission description (optional)"
                            value={form.description}
                            onChange={handleDescriptionChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Describe what this permission is for
                        </p>
                    </div>
                </div>

                {/* FORM ACTIONS */}
                <div className="flex items-center justify-end gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                        disabled={isLoading}
                        className="border-gray-300 dark:border-white/[0.05]"
                    >
                        Cancel
                    </Button>

                    <Button
                        size="sm"
                        className="bg-brand-500 hover:bg-brand-600 text-white"
                        disabled={isLoading}
                    >
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Permission" : "Update Permission"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
