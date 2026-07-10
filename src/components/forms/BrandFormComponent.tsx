"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useBrands } from "@/hooks/useBrands";

interface BrandFormProps {
    mode: "create" | "edit";
    brandId?: string;
}

export default function BrandForm({ mode, brandId }: BrandFormProps) {
    const router = useRouter();
    const { getBrandById, createBrand, updateBrand } = useBrands();

    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        is_active: true,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && brandId) {
            const fetch = async () => {
                setIsFetching(true);
                try {
                    const data = await getBrandById(brandId);
                    if (data) {
                        setForm({ name: data.name, slug: data.slug, description: data.description || "", is_active: data.is_active });
                    } else {
                        setError("Brand not found");
                    }
                } catch (err) {
                    setError(err instanceof Error ? err.message : "Failed to fetch brand");
                } finally {
                    setIsFetching(false);
                }
            };
            fetch();
        }
    }, [mode, brandId, getBrandById]);

    const generateSlug = (text: string) => text.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setForm((prev) => ({ ...prev, name: value, slug: generateSlug(value) }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, slug: generateSlug(e.target.value) }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleDescriptionChange = (value: string) => {
        setForm((prev) => ({ ...prev, description: value }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleStatusChange = (value: string | number) => {
        setForm((prev) => ({ ...prev, is_active: String(value) === "active" }));
        setSuccessMessage(null);
    };

    const validate = (): boolean => {
        if (!form.name.trim()) { setError("Nama merek tidak boleh kosong"); return false; }
        if (!form.slug.trim()) { setError("Slug tidak boleh kosong"); return false; }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setIsLoading(true);
        setError(null);

        try {
            const payload = { name: form.name.trim(), slug: form.slug.trim(), description: form.description.trim() || undefined, is_active: form.is_active };
            if (mode === "create") {
                await createBrand(payload);
                router.push("/product/brands");
            } else {
                if (!brandId) return;
                await updateBrand(brandId, payload);
                setSuccessMessage("Brand updated successfully!");
                setTimeout(() => router.push("/product/brands"), 1500);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${mode} brand`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => router.back();

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Brand" : "Form Edit Brand"}>
                <div className="flex items-center justify-center py-12"><p className="text-gray-500">Loading...</p></div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Brand" : "Form Edit Brand"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
                {successMessage && <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">{successMessage}</div>}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <Label>Name <span className="text-red-500">*</span></Label>
                        <Input type="text" placeholder="e.g., Toyota, Honda" value={form.name} onChange={handleNameChange} disabled={isLoading} />
                        <p className="mt-1 text-xs text-gray-500">Brand name will auto-generate the slug</p>
                    </div>
                    <div>
                        <Label>Slug <span className="text-red-500">*</span></Label>
                        <Input type="text" placeholder="e.g., toyota, honda" value={form.slug} onChange={handleSlugChange} disabled={isLoading} />
                    </div>
                    <div className="md:col-span-2">
                        <Label>Description</Label>
                        <TextArea rows={3} placeholder="Enter brand description (optional)" value={form.description} onChange={handleDescriptionChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Status</Label>
                        <Select options={[{ label: "Active", value: "active" }, { label: "Inactive", value: "inactive" }]} value={form.is_active ? "active" : "inactive"} onChange={handleStatusChange} disabled={isLoading} />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Button variant="outline" size="sm" onClick={handleCancel} disabled={isLoading}>Cancel</Button>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading}>
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Brand" : "Update Brand"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
