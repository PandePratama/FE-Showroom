"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useCarModels } from "@/hooks/useCarModels";
import { useBrands } from "@/hooks/useBrands";

interface CarModelFormProps {
    mode: "create" | "edit";
    carModelId?: string;
}

export default function CarModelForm({ mode, carModelId }: CarModelFormProps) {
    const router = useRouter();
    const { getCarModelById, createCarModel, updateCarModel } = useCarModels();
    const { brands, isLoading: isLoadingBrands } = useBrands();

    const [form, setForm] = useState({
        brand_id: "",
        name: "",
        slug: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && carModelId) {
            const fetch = async () => {
                setIsFetching(true);
                try {
                    const data = await getCarModelById(carModelId);
                    if (data) {
                        setForm({ brand_id: String(data.brand_id), name: data.name, slug: data.slug });
                    } else {
                        setError("Car model not found");
                    }
                } catch (err) {
                    setError(err instanceof Error ? err.message : "Failed to fetch car model");
                } finally {
                    setIsFetching(false);
                }
            };
            fetch();
        }
    }, [mode, carModelId, getCarModelById]);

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

    const handleBrandChange = (value: string | number) => {
        setForm((prev) => ({ ...prev, brand_id: String(value) }));
        setError(null);
        setSuccessMessage(null);
    };

    const validate = (): boolean => {
        if (!form.brand_id) { setError("Merek harus dipilih"); return false; }
        if (!form.name.trim()) { setError("Nama model tidak boleh kosong"); return false; }
        if (!form.slug.trim()) { setError("Slug tidak boleh kosong"); return false; }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setIsLoading(true);
        setError(null);

        try {
            const payload = { brand_id: form.brand_id, name: form.name.trim(), slug: form.slug.trim() };
            if (mode === "create") {
                await createCarModel(payload);
                router.push("/product/car-models");
            } else {
                if (!carModelId) return;
                await updateCarModel(carModelId, payload);
                setSuccessMessage("Car model updated successfully!");
                setTimeout(() => router.push("/product/car-models"), 1500);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${mode} car model`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => router.back();

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Car Model" : "Form Edit Car Model"}>
                <div className="flex items-center justify-center py-12"><p className="text-gray-500">Loading...</p></div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Car Model" : "Form Edit Car Model"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
                {successMessage && <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">{successMessage}</div>}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <Label>Merek <span className="text-red-500">*</span></Label>
                        <Select
                            options={[
                                { label: "-- Pilih Merek --", value: "" },
                                ...brands.map((b) => ({ label: b.name, value: String(b.id) })),
                            ]}
                            value={form.brand_id}
                            onChange={handleBrandChange}
                            disabled={isLoading || isLoadingBrands}
                        />
                    </div>
                    <div>
                        <Label>Nama Model <span className="text-red-500">*</span></Label>
                        <Input type="text" placeholder="e.g., Fortuner, Civic" value={form.name} onChange={handleNameChange} disabled={isLoading} />
                        <p className="mt-1 text-xs text-gray-500">Model name will auto-generate the slug</p>
                    </div>
                    <div>
                        <Label>Slug <span className="text-red-500">*</span></Label>
                        <Input type="text" placeholder="e.g., fortuner, civic" value={form.slug} onChange={handleSlugChange} disabled={isLoading} />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Button variant="outline" size="sm" onClick={handleCancel} disabled={isLoading}>Cancel</Button>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading}>
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Car Model" : "Update Car Model"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
