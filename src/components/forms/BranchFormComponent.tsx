"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useBranches } from "@/hooks/useBranches";

interface BranchFormProps {
    mode: "create" | "edit";
    branchId?: number;
}

export default function BranchForm({ mode, branchId }: BranchFormProps) {
    const router = useRouter();
    const { getBranchById, createBranch, updateBranch } = useBranches();

    const [form, setForm] = useState({
        code: "",
        name: "",
        address: "",
        city: "",
        province: "",
        postal_code: "",
        latitude: "",
        longitude: "",
        google_maps: "",
        phone: "",
        email: "",
        is_active: true,
    });

    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && branchId) {
            const fetchBranch = async () => {
                setIsFetching(true);
                try {
                    const branchData = await getBranchById(branchId);
                    if (branchData) {
                        setForm({
                            code: branchData.code,
                            name: branchData.name,
                            address: branchData.address || "",
                            city: branchData.city,
                            province: branchData.province,
                            postal_code: branchData.postal_code || "",
                            latitude: branchData.latitude !== null ? String(branchData.latitude) : "",
                            longitude: branchData.longitude !== null ? String(branchData.longitude) : "",
                            google_maps: branchData.google_maps || "",
                            phone: branchData.phone || "",
                            email: branchData.email || "",
                            is_active: branchData.is_active,
                        });
                        if (branchData.image_url) setImagePreview(branchData.image_url);
                    } else {
                        setError("Branch not found");
                    }
                } catch (err) {
                    const errorMessage = err instanceof Error ? err.message : "Failed to fetch branch";
                    setError(errorMessage);
                } finally {
                    setIsFetching(false);
                }
            };

            fetchBranch();
        }
    }, [mode, branchId, getBranchById]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (validationErrors[name]) {
            setValidationErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
        setSuccessMessage(null);
    };

    const handleAddressChange = (value: string) => {
        setForm((prev) => ({ ...prev, address: value }));
        if (validationErrors.address) {
            setValidationErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.address;
                return newErrors;
            });
        }
        setSuccessMessage(null);
    };

    const handleStatusChange = (value: string | number) => {
        setForm((prev) => ({ ...prev, is_active: String(value) === "active" }));
        setSuccessMessage(null);
    };

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {};
        if (!form.code.trim()) errors.code = "Kode cabang tidak boleh kosong";
        if (!form.name.trim()) errors.name = "Nama cabang tidak boleh kosong";
        if (!form.city.trim()) errors.city = "Kota tidak boleh kosong";
        if (!form.province.trim()) errors.province = "Provinsi tidak boleh kosong";

        if (form.latitude && (isNaN(Number(form.latitude)) || Number(form.latitude) < -90 || Number(form.latitude) > 90)) {
            errors.latitude = "Latitude harus angka antara -90 s/d 90";
        }
        if (form.longitude && (isNaN(Number(form.longitude)) || Number(form.longitude) < -180 || Number(form.longitude) > 180)) {
            errors.longitude = "Longitude harus angka antara -180 s/d 180";
        }
        if (form.phone && !/^\d+$/.test(form.phone.replace(/\s/g, ""))) {
            errors.phone = "Nomor telepon harus berupa angka";
        }
        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errors.email = "Format email tidak valid";
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) {
            if (!["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size > 5 * 1024 * 1024) {
                setError("File tidak valid. Maks 5MB, format: jpeg/png/webp");
                return;
            }
            setImageFile(f);
            const reader = new FileReader();
            reader.onload = (ev) => setImagePreview(ev.target?.result as string);
            reader.readAsDataURL(f);
        }
        setError(null);
    };

    const handleSave = async () => {
        setError(null);
        setSuccessMessage(null);
        if (!validateForm()) return;
        setIsLoading(true);

        try {
            const fd = new FormData();
            fd.append("code", form.code.trim());
            fd.append("name", form.name.trim());
            fd.append("city", form.city.trim());
            fd.append("province", form.province.trim());
            if (form.address) fd.append("address", form.address.trim());
            if (form.postal_code) fd.append("postal_code", form.postal_code.trim());
            if (form.latitude) fd.append("latitude", form.latitude);
            if (form.longitude) fd.append("longitude", form.longitude);
            if (form.google_maps) fd.append("google_maps", form.google_maps.trim());
            if (form.phone) fd.append("phone", form.phone);
            if (form.email) fd.append("email", form.email);
            fd.append("is_active", form.is_active ? "1" : "0");
            if (imageFile) fd.append("image", imageFile);

            if (mode === "create") {
                await createBranch(fd);
                router.push("/user-management/branch");
            } else {
                if (!branchId) { setError("Branch ID not found"); return; }
                await updateBranch(branchId, fd);
                setSuccessMessage("Branch updated successfully!");
                setTimeout(() => router.push("/user-management/branch"), 1500);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${mode} branch`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => router.back();

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Branch" : "Form Edit Branch"}>
                <div className="flex items-center justify-center py-12"><p className="text-gray-500 dark:text-gray-400">Loading...</p></div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Branch" : "Form Edit Branch"}>
            {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">{error}</div>
            )}
            {successMessage && (
                <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300">{successMessage}</div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <Label htmlFor="code">Kode Cabang <span className="text-red-500">*</span></Label>
                    <Input id="code" name="code" type="text" placeholder="e.g., PST, JKT, BDG" value={form.code} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.code} hint={validationErrors.code} />
                </div>
                <div>
                    <Label htmlFor="name">Nama Cabang <span className="text-red-500">*</span></Label>
                    <Input id="name" name="name" type="text" placeholder="e.g., Cabang Pusat, Cabang Jakarta" value={form.name} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.name} hint={validationErrors.name} />
                </div>

                <div className="md:col-span-2">
                    <Label>Foto Showroom</Label>
                    <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 hover:border-brand-500 dark:border-gray-700">
                        <span className="text-sm text-gray-500">{imageFile ? imageFile.name : "Klik untuk upload foto (max 5MB, jpeg/png/webp)"}</span>
                        <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageSelect} />
                    </label>
                    {imagePreview && (
                        <div className="mt-3 flex items-center gap-4">
                            <Image src={imagePreview} alt="Foto Showroom" width={120} height={80} className="h-20 w-32 rounded-lg object-cover border" />
                            {imageFile === null && <span className="text-xs text-gray-400">Foto saat ini</span>}
                        </div>
                    )}
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="address">Alamat</Label>
                    <TextArea rows={3} placeholder="e.g., Jl. Contoh No. 123, Kelurahan, Kecamatan, Kota" value={form.address} onChange={handleAddressChange} disabled={isLoading} />
                </div>

                <div>
                    <Label htmlFor="city">Kota <span className="text-red-500">*</span></Label>
                    <Input id="city" name="city" type="text" placeholder="e.g., Jakarta, Bandung, Surabaya" value={form.city} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.city} hint={validationErrors.city} />
                </div>
                <div>
                    <Label htmlFor="province">Provinsi <span className="text-red-500">*</span></Label>
                    <Input id="province" name="province" type="text" placeholder="e.g., DKI Jakarta, Jawa Barat" value={form.province} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.province} hint={validationErrors.province} />
                </div>

                <div>
                    <Label htmlFor="postal_code">Kode Pos</Label>
                    <Input id="postal_code" name="postal_code" type="text" placeholder="e.g., 40115" value={form.postal_code} onChange={handleInputChange} disabled={isLoading} />
                </div>
                <div>
                    <Label htmlFor="phone">Telepon</Label>
                    <Input id="phone" name="phone" type="text" placeholder="e.g., 021-12345678" value={form.phone} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.phone} hint={validationErrors.phone} />
                </div>

                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="e.g., cabang@showroom.com" value={form.email} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.email} hint={validationErrors.email} />
                </div>
                <div>
                    <Label htmlFor="is_active">Status</Label>
                    <Select id="is_active" options={[{ label: "Active", value: "active" }, { label: "Inactive", value: "inactive" }]} value={form.is_active ? "active" : "inactive"} onChange={(value) => handleStatusChange(value)} disabled={isLoading} />
                </div>

                <div>
                    <Label htmlFor="latitude">Latitude</Label>
                    <Input id="latitude" name="latitude" type="text" placeholder="e.g., -6.9175" value={form.latitude} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.latitude} hint={validationErrors.latitude} />
                </div>
                <div>
                    <Label htmlFor="longitude">Longitude</Label>
                    <Input id="longitude" name="longitude" type="text" placeholder="e.g., 107.6191" value={form.longitude} onChange={handleInputChange} disabled={isLoading} error={!!validationErrors.longitude} hint={validationErrors.longitude} />
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="google_maps">Google Maps Link</Label>
                    <Input id="google_maps" name="google_maps" type="text" placeholder="e.g., https://maps.google.com/?q=..." value={form.google_maps} onChange={handleInputChange} disabled={isLoading} />
                </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
                <Button variant="outline" size="sm" onClick={handleCancel} disabled={isLoading} className="border-gray-300 dark:border-white/[0.05]">Cancel</Button>
                <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading} onClick={handleSave}>
                    {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Branch" : "Update Branch"}
                </Button>
            </div>
        </ComponentCard>
    );
}
