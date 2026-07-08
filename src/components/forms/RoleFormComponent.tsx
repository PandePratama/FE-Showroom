"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import ComponentCard from "@/components/common/ComponentCard";
import { useRoles } from "@/hooks/useRoles";
import { usePermissions } from "@/hooks/usePermissions";

interface RoleFormProps {
    mode: "create" | "edit";
    roleId?: number;
}

export default function RoleForm({ mode, roleId }: RoleFormProps) {
    const router = useRouter();
    const { getRoleById, createRole, updateRole } = useRoles();
    const { permissions, isLoading: isLoadingPermissions } = usePermissions();
    const [searchPermission, setSearchPermission] = useState("");

    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        permissions: [] as number[],
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isPermissionsOpen, setIsPermissionsOpen] = useState(false);

    // Fetch role data on mount if in edit mode
    useEffect(() => {
        if (mode === "edit" && typeof roleId === "number") {
            const fetchRole = async () => {
                setIsFetching(true);
                try {
                    const roleData = await getRoleById(roleId);
                    if (roleData) {
                        setForm({
                            name: roleData.name,
                            slug: roleData.slug,
                            description: roleData.description || "",
                            permissions:
                                roleData.permissions?.map(
                                    (permission: { id: number }) => permission.id
                                ) || [],
                        });
                    } else {
                        setError("Role not found");
                    }
                } catch (err) {
                    const errorMessage = err instanceof Error ? err.message : "Failed to fetch role";
                    setError(errorMessage);
                } finally {
                    setIsFetching(false);
                }
            };

            fetchRole();
        }
    }, [mode, roleId, getRoleById]);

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

    const handlePermissionChange = (permissionId: number) => {
        setForm((prev) => ({
            ...prev,
            permissions: prev.permissions.includes(permissionId)
                ? prev.permissions.filter((id) => id !== permissionId)
                : [...prev.permissions, permissionId],
        }));
        setError(null);
        setSuccessMessage(null);
    };

    const toggleAllPermissions = (checked: boolean) => {
        setForm((prev) => ({
            ...prev,
            permissions: checked ? permissions.map((p) => p.id) : [],
        }));
        setError(null);
        setSuccessMessage(null);
    };

    const filteredPermissions = permissions.filter(
        (permission) =>
            permission.name
                .toLowerCase()
                .includes(searchPermission.toLowerCase()) ||
            permission.slug
                .toLowerCase()
                .includes(searchPermission.toLowerCase())
    );

    const validateForm = (): boolean => {
        if (!form.name.trim()) {
            setError("Nama role tidak boleh kosong");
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
                permissions: form.permissions,
            };

            if (mode === "create") {
                await createRole(payload);
                alert("Role berhasil dibuat");
                router.push("/user-management/role");
            } else {
                if (!roleId) {
                    setError("Role ID not found");
                    return;
                }

                await updateRole(roleId, payload);
                setSuccessMessage("Role updated successfully!");

                // Redirect after 1.5 seconds
                setTimeout(() => {
                    router.push("/user-management/role");
                }, 1500);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : `Gagal ${mode} role`;
            setError(errorMessage);
            console.error(`Error ${mode}ing role:`, err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        router.back();
    };

    const isAllSelected = permissions.length > 0 && form.permissions.length === permissions.length;

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Role" : "Form Edit Role"}>
                <div className="flex items-center justify-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">Loading...</p>
                </div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Role" : "Form Edit Role"}>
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
                            placeholder="e.g., Administrator, Manager, Staff"
                            value={form.name}
                            onChange={handleNameChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Role name will auto-generate the slug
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
                            placeholder="e.g., administrator, manager, staff"
                            value={form.slug}
                            onChange={handleSlugChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Unique identifier for the role (auto-generated from name)
                        </p>
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <Label htmlFor="description">Description</Label>

                        <TextArea
                            rows={4}
                            placeholder="Enter role description (optional)"
                            value={form.description}
                            onChange={handleDescriptionChange}
                            disabled={isLoading}
                        />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Describe what this role is for and its responsibilities
                        </p>
                    </div>

                    {/* PERMISSIONS */}
                    <div className="relative">
                        <Label>Permissions</Label>

                        <button
                            type="button"
                            onClick={() => setIsPermissionsOpen(!isPermissionsOpen)}
                            className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-left dark:border-gray-700 dark:bg-gray-900"
                        >
                            <div className="flex items-center gap-2">
                                <span>
                                    {form.permissions.length > 0
                                        ? `${form.permissions.length} permissions selected`
                                        : "Pilih Permissions"}
                                </span>
                            </div>

                            <svg
                                className={`h-5 w-5 transition-transform ${isPermissionsOpen ? "rotate-180" : ""
                                    }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {isPermissionsOpen && (
                            <div className="absolute z-50 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">

                                {/* SEARCH */}
                                <div className="border-b p-3">
                                    <Input
                                        type="text"
                                        placeholder="Cari..."
                                        value={searchPermission}
                                        onChange={(e) =>
                                            setSearchPermission(e.target.value)
                                        }
                                    />
                                </div>

                                {/* SELECT ALL */}
                                <div className="border-b px-4 py-3">
                                    <label className="flex cursor-pointer items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={isAllSelected}
                                            onChange={(e) =>
                                                toggleAllPermissions(
                                                    e.target.checked
                                                )
                                            }
                                        />

                                        <span className="font-medium">
                                            Select All ({permissions.length})
                                        </span>
                                    </label>
                                </div>

                                {/* PERMISSION LIST */}
                                <div className="max-h-80 overflow-y-auto">
                                    {filteredPermissions.map((permission) => (
                                        <label
                                            key={permission.id}
                                            className="flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={form.permissions.includes(
                                                    permission.id
                                                )}
                                                onChange={() =>
                                                    handlePermissionChange(
                                                        permission.id
                                                    )
                                                }
                                            />

                                            <span>
                                                {permission.slug}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}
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
                        disabled={isLoading || isLoadingPermissions}
                    >
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Role" : "Update Role"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
