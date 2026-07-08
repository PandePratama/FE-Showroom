"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useUsers } from "@/hooks/useUsers";
import { useRoles } from "@/hooks/useRoles";

interface UserFormProps {
    mode: "create" | "edit";
    userId?: number;
}

export default function UserForm({ mode, userId }: UserFormProps) {
    const router = useRouter();
    const { getUserById, createUser, updateUser } = useUsers();
    const { roles, isLoading: isLoadingRoles } = useRoles();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role_id: null as number | null,
        is_active: true,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // Fetch user data on mount if in edit mode
    useEffect(() => {
        if (mode === "edit" && userId) {
            const fetchUser = async () => {
                setIsFetching(true);
                try {
                    const userData = await getUserById(userId);
                    if (userData) {
                        setForm({
                            name: userData.name,
                            email: userData.email,
                            phone: userData.phone || "",
                            password: "",
                            role_id: userData.roles?.[0]?.id || null,
                            is_active: userData.is_active,
                        });
                    } else {
                        setError("User not found");
                    }
                } catch (err) {
                    const errorMessage = err instanceof Error ? err.message : "Failed to fetch user";
                    setError(errorMessage);
                } finally {
                    setIsFetching(false);
                }
            };

            fetchUser();
        }
    }, [mode, userId, getUserById]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field when user starts typing
        if (validationErrors[name]) {
            setValidationErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
        setSuccessMessage(null);
    };

    const handleRoleChange = (value: string | number) => {
        const roleId = typeof value === "string" ? (value ? parseInt(value) : null) : value;
        setForm((prev) => ({
            ...prev,
            role_id: roleId,
        }));
        if (validationErrors["role_id"]) {
            setValidationErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors["role_id"];
                return newErrors;
            });
        }
        setSuccessMessage(null);
    };

    const handleStatusChange = (value: string | number) => {
        setForm((prev) => ({
            ...prev,
            is_active: String(value) === "active",
        }));
        setSuccessMessage(null);
    };

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {};

        if (!form.name.trim()) {
            errors.name = "Name is required";
        }

        if (mode === "create") {
            if (!form.email.trim()) {
                errors.email = "Email is required";
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
                errors.email = "Please enter a valid email";
            }

            if (!form.password) {
                errors.password = "Password is required";
            } else if (form.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
            }
        } else {
            // Edit mode - email is optional if not changed
            if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
                errors.email = "Please enter a valid email";
            }

            // Password is optional for edit
            if (form.password && form.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
            }
        }

        if (form.phone && !/^\d+$/.test(form.phone.replace(/\s/g, ""))) {
            errors.phone = "Phone must contain only numbers";
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSave = async () => {
        setError(null);
        setSuccessMessage(null);

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            if (mode === "create") {
                const payload: any = {
                    name: form.name,
                    email: form.email,
                    password: form.password,
                    is_active: form.is_active,
                };

                if (form.phone) {
                    payload.phone = form.phone;
                }

                if (form.role_id) {
                    payload.roles = [form.role_id];
                }

                await createUser(payload);
                router.push("/user-management/user");
            } else {
                if (!userId) {
                    setError("User ID not found");
                    return;
                }

                const payload: any = {
                    name: form.name,
                    email: form.email,
                    is_active: form.is_active,
                };

                if (form.password) {
                    payload.password = form.password;
                }

                if (form.phone) {
                    payload.phone = form.phone;
                }

                if (form.role_id) {
                    payload.roles = [form.role_id];
                }

                await updateUser(userId, payload);
                setSuccessMessage("User updated successfully!");

                // Redirect after 1.5 seconds
                setTimeout(() => {
                    router.push("/user-management/user");
                }, 1500);
            }
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : `Failed to ${mode} user`;
            setError(errorMessage);
            console.error(`Error ${mode}ing user:`, err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        router.back();
    };

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add User" : "Form Edit User"}>
                <div className="flex items-center justify-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">Loading...</p>
                </div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add User" : "Form Edit User"}>
            {/* ERROR MESSAGE */}
            {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                    {error}
                </div>
            )}

            {/* SUCCESS MESSAGE */}
            {successMessage && (
                <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300">
                    {successMessage}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* FULL NAME */}
                <div>
                    <Label htmlFor="name">
                        Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter full name"
                        value={form.name}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        error={!!validationErrors.name}
                        hint={validationErrors.name}
                    />
                </div>

                {/* EMAIL */}
                <div>
                    <Label htmlFor="email">
                        Email {mode === "create" && <span className="text-red-500">*</span>}
                    </Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        value={form.email}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        error={!!validationErrors.email}
                        hint={validationErrors.email}
                    />
                </div>

                {/* PHONE */}
                <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                        id="phone"
                        name="phone"
                        type="text"
                        placeholder="Enter phone number"
                        value={form.phone}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        error={!!validationErrors.phone}
                        hint={validationErrors.phone}
                    />
                </div>

                {/* ROLE */}
                <div>
                    <Label htmlFor="role_id">Role</Label>
                    <Select
                        id="role_id"
                        options={[
                            { label: "-- Select Role --", value: "" },
                            ...roles.map((role) => ({
                                label: role.name,
                                value: role.id.toString(),
                            })),
                        ]}
                        value={form.role_id?.toString() || ""}
                        onChange={(value) => handleRoleChange(value)}
                        disabled={isLoading || isLoadingRoles}
                    />
                </div>

                {/* PASSWORD */}
                <div>
                    <Label htmlFor="password">
                        Password {mode === "create" && <span className="text-red-500">*</span>}
                    </Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder={mode === "create" ? "Enter password" : "Leave blank to keep current"}
                        value={form.password}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        error={!!validationErrors.password}
                        hint={validationErrors.password}
                    />
                </div>

                {/* STATUS */}
                <div>
                    <Label htmlFor="is_active">Status</Label>
                    <Select
                        id="is_active"
                        options={[
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ]}
                        value={form.is_active ? "active" : "inactive"}
                        onChange={(value) => handleStatusChange(value)}
                        disabled={isLoading}
                    />
                </div>
            </div>

            {/* FORM ACTIONS */}
            <div className="mt-6 flex items-center justify-end gap-3">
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
                    disabled={isLoading || isLoadingRoles}
                    onClick={handleSave}
                >
                    {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create User" : "Update User"}
                </Button>
            </div>
        </ComponentCard>
    );
}
