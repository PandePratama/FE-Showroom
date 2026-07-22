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
import { useBranches } from "@/hooks/useBranches";

interface UserFormProps {
    mode: "create" | "edit";
    userId?: number;
}

export default function UserForm({ mode, userId }: UserFormProps) {
    const router = useRouter();
    const { getUserById, createUser, updateUser } = useUsers();
    const { roles, isLoading: isLoadingRoles } = useRoles();
    const { branches, isLoading: isLoadingBranches } = useBranches();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role_id: null as number | null,
        is_active: true,
    });

    const [selectedBranchIds, setSelectedBranchIds] = useState<number[]>([]);
    const [isBranchesOpen, setIsBranchesOpen] = useState(false);
    const [searchBranch, setSearchBranch] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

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
                        setSelectedBranchIds(userData.branches?.map((b) => b.id) || []);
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

    const toggleBranch = (branchId: number) => {
        setSelectedBranchIds((prev) =>
            prev.includes(branchId) ? prev.filter((id) => id !== branchId) : [...prev, branchId]
        );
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
            if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
                errors.email = "Please enter a valid email";
            }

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
            const payload: any = {
                name: form.name,
                email: form.email,
                is_active: form.is_active,
            };

            if (mode === "create") {
                payload.password = form.password;
            } else if (form.password) {
                payload.password = form.password;
            }

            if (form.phone) {
                payload.phone = form.phone;
            }

            if (form.role_id) {
                payload.roles = [form.role_id];
            }

            if (selectedBranchIds.length > 0) {
                payload.branches = selectedBranchIds;
            }

            if (mode === "create") {
                await createUser(payload);
                router.push("/user-management/user");
            } else {
                if (!userId) {
                    setError("User ID not found");
                    return;
                }
                await updateUser(userId, payload);
                setSuccessMessage("User updated successfully!");
                setTimeout(() => {
                    router.push("/user-management/user");
                }, 1500);
            }
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : `Failed to ${mode} user`;
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredBranches = branches.filter(
        (branch) =>
            branch.name.toLowerCase().includes(searchBranch.toLowerCase()) ||
            branch.city.toLowerCase().includes(searchBranch.toLowerCase())
    );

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
            {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                    {error}
                </div>
            )}

            {successMessage && (
                <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300">
                    {successMessage}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

                <div className="md:col-span-2 relative">
                    <Label>Akses Cabang</Label>

                    <button
                        type="button"
                        onClick={() => setIsBranchesOpen(!isBranchesOpen)}
                        disabled={isLoading || isLoadingBranches}
                        className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-left dark:border-gray-700 dark:bg-gray-900"
                    >
                        <span className={selectedBranchIds.length > 0 ? "" : "text-gray-400"}>
                            {isLoadingBranches
                                ? "Loading..."
                                : selectedBranchIds.length > 0
                                    ? `${selectedBranchIds.length} cabang dipilih`
                                    : "Pilih Cabang"}
                        </span>
                        <svg className={`h-5 w-5 transition-transform ${isBranchesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {isBranchesOpen && (
                        <div className="absolute z-50 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">
                            <div className="border-b p-3">
                                <Input
                                    type="text"
                                    placeholder="Cari cabang..."
                                    value={searchBranch}
                                    onChange={(e) => setSearchBranch(e.target.value)}
                                />
                            </div>

                            <div className="border-b px-4 py-3">
                                <label className="flex cursor-pointer items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={filteredBranches.length > 0 && filteredBranches.every((b) => selectedBranchIds.includes(b.id))}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedBranchIds((prev) => [...new Set([...prev, ...filteredBranches.map((b) => b.id)])]);
                                            } else {
                                                setSelectedBranchIds((prev) => prev.filter((id) => !filteredBranches.some((b) => b.id === id)));
                                            }
                                        }}
                                    />
                                    <span className="font-medium">Select All ({branches.length})</span>
                                </label>
                            </div>

                            <div className="max-h-80 overflow-y-auto">
                                {filteredBranches.length === 0 ? (
                                    <div className="px-4 py-8 text-center text-sm text-gray-400">Tidak ada cabang ditemukan</div>
                                ) : (
                                    filteredBranches.map((branch) => (
                                        <label key={branch.id} className="flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5">
                                            <input
                                                type="checkbox"
                                                checked={selectedBranchIds.includes(branch.id)}
                                                onChange={() => toggleBranch(branch.id)}
                                            />
                                            <span>{branch.name}</span>
                                        </label>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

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
