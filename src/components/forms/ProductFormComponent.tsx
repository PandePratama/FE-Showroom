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
import { useProducts, ProductImage } from "@/hooks/useProducts";
import { useBrands } from "@/hooks/useBrands";
import { useBranches } from "@/hooks/useBranches";

interface ProductFormProps {
    mode: "create" | "edit";
    productUuid?: string;
}

export default function ProductForm({ mode, productUuid }: ProductFormProps) {
    const router = useRouter();
    const { getProductById, createProduct, updateProduct, uploadImage, deleteImage, setPrimaryImage } = useProducts();
    const { brands } = useBrands();
    const { branches } = useBranches();

    const [carModels, setCarModels] = useState<{ id: string; uuid: string; name: string }[]>([]);
    const [form, setForm] = useState({
        branch_id: "",
        brand_id: "",
        car_model_id: "",
        sku: "",
        slug: "",
        title: "",
        year: new Date().getFullYear().toString(),
        color: "",
        transmission: "",
        fuel_type: "",
        engine: "",
        engine_capacity: "",
        mileage: "",
        price: "",
        description: "",
        featured: false,
        publish_status: "draft",
    });

    const [existingImages, setExistingImages] = useState<ProductImage[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && productUuid) {
            const fetch = async () => {
                setIsFetching(true);
                try {
                    const data = await getProductById(productUuid);
                    if (data) {
                        setForm({
                            branch_id: String(data.branch_id),
                            brand_id: String(data.brand_id),
                            car_model_id: String(data.car_model_id),
                            sku: data.sku,
                            slug: data.slug,
                            title: data.title,
                            year: String(data.year),
                            color: data.color,
                            transmission: data.transmission || "",
                            fuel_type: data.fuel_type || "",
                            engine: data.engine || "",
                            engine_capacity: data.engine_capacity ? String(data.engine_capacity) : "",
                            mileage: data.mileage ? String(data.mileage) : "",
                            price: String(data.price),
                            description: data.description || "",
                            featured: data.featured,
                            publish_status: data.publish_status,
                        });
                        setExistingImages(data.images || []);
                        if (data.brand_id) {
                            loadCarModels(data.brand_id);
                        }
                    } else {
                        setError("Product not found");
                    }
                } catch (err) {
                    setError(err instanceof Error ? err.message : "Failed to fetch product");
                } finally {
                    setIsFetching(false);
                }
            };
            fetch();
        }
    }, [mode, productUuid, getProductById]);

    const loadCarModels = async (brandId: string | number) => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";
            const res = await fetch(`${API_URL}/car-models?brand_id=${brandId}&per_page=100`, { credentials: "include" });
            const json = await res.json();
            setCarModels(json.data || []);
        } catch {
            setCarModels([]);
        }
    };

    const handleBrandChange = (value: string | number) => {
        const brandId = String(value);
        setForm((prev) => ({ ...prev, brand_id: brandId, car_model_id: "" }));
        if (brandId) loadCarModels(brandId);
        setError(null);
        setSuccessMessage(null);
    };

    const generateSlug = (text: string) => text.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setForm((prev) => ({ ...prev, title: value, slug: generateSlug(value) }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleTextAreaChange = (value: string) => {
        setForm((prev) => ({ ...prev, description: value }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleSelectChange = (name: string) => (value: string | number) => {
        setForm((prev) => ({ ...prev, [name]: String(value) }));
        setError(null);
        setSuccessMessage(null);
    };

    const handleBooleanChange = (name: string) => (value: string | number) => {
        setForm((prev) => ({ ...prev, [name]: String(value) === "true" }));
        setError(null);
        setSuccessMessage(null);
    };

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => {
        const y = currentYear - i;
        return { label: String(y), value: String(y) };
    });

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const validFiles = files.filter((f) => {
            const type = f.type.toLowerCase();
            return ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(type) && f.size <= 5 * 1024 * 1024;
        });
        if (validFiles.length !== files.length) {
            setError("Beberapa file tidak valid. Maks 5MB, format: jpeg/png/webp");
        }
        setSelectedFiles((prev) => [...prev, ...validFiles]);
        validFiles.forEach((f) => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (ev.target?.result) setPreviews((prev) => [...prev, ev.target!.result as string]);
            };
            reader.readAsDataURL(f);
        });
        e.target.value = "";
    };

    const removeFile = (idx: number) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
        setPreviews((prev) => prev.filter((_, i) => i !== idx));
    };

    const validate = (): boolean => {
        if (!form.branch_id) { setError("Cabang harus dipilih"); return false; }
        if (!form.brand_id) { setError("Merek harus dipilih"); return false; }
        if (!form.car_model_id) { setError("Model mobil harus dipilih"); return false; }
        if (!form.sku.trim()) { setError("SKU tidak boleh kosong"); return false; }
        if (!form.title.trim()) { setError("Judul tidak boleh kosong"); return false; }
        if (!form.year) { setError("Tahun harus dipilih"); return false; }
        if (!form.color.trim()) { setError("Warna tidak boleh kosong"); return false; }
        if (!form.price) { setError("Harga tidak boleh kosong"); return false; }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setIsLoading(true);
        setError(null);

        try {
            const payload: any = {
                branch_id: form.branch_id,
                brand_id: form.brand_id,
                car_model_id: form.car_model_id,
                sku: form.sku.trim(),
                slug: form.slug.trim() || generateSlug(form.title),
                title: form.title.trim(),
                year: parseInt(form.year),
                color: form.color.trim(),
                price: parseInt(form.price.replace(/\D/g, "")),
                publish_status: form.publish_status,
                featured: form.featured,
            };
            if (form.transmission) payload.transmission = form.transmission;
            if (form.fuel_type) payload.fuel_type = form.fuel_type;
            if (form.engine.trim()) payload.engine = form.engine.trim();
            if (form.engine_capacity) payload.engine_capacity = parseInt(form.engine_capacity);
            if (form.mileage) payload.mileage = parseInt(form.mileage);
            if (form.description.trim()) payload.description = form.description.trim();

            if (mode === "create") {
                const created = await createProduct(payload);
                if (selectedFiles.length > 0) {
                    for (let i = 0; i < selectedFiles.length; i++) {
                        await uploadImage(created.uuid, selectedFiles[i], i === 0);
                    }
                }
                router.push("/product/products");
            } else {
                if (!productUuid) return;
                const updated = await updateProduct(productUuid, payload);
                if (selectedFiles.length > 0) {
                    for (let i = 0; i < selectedFiles.length; i++) {
                        await uploadImage(productUuid, selectedFiles[i], i === 0 && (!updated.images || updated.images.length === 0));
                    }
                }
                setSuccessMessage("Product updated successfully!");
                setTimeout(() => router.push("/product/products"), 1500);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${mode} product`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => router.back();

    if (isFetching) {
        return (
            <ComponentCard title={mode === "create" ? "Form Add Product" : "Form Edit Product"}>
                <div className="flex items-center justify-center py-12"><p className="text-gray-500">Loading...</p></div>
            </ComponentCard>
        );
    }

    return (
        <ComponentCard title={mode === "create" ? "Form Add Product" : "Form Edit Product"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
                {successMessage && <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">{successMessage}</div>}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div>
                        <Label>Cabang <span className="text-red-500">*</span></Label>
                        <Select options={[{ label: "-- Pilih Cabang --", value: "" }, ...branches.map((b) => ({ label: `${b.name} (${b.code})`, value: String(b.id) }))]} value={form.branch_id} onChange={handleSelectChange("branch_id")} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Merek <span className="text-red-500">*</span></Label>
                        <Select options={[{ label: "-- Pilih Merek --", value: "" }, ...brands.map((b) => ({ label: b.name, value: String(b.id) }))]} value={form.brand_id} onChange={handleBrandChange} disabled={isLoading || brands.length === 0} />
                    </div>
                    <div>
                        <Label>Model Mobil <span className="text-red-500">*</span></Label>
                        <Select options={[{ label: form.brand_id ? "-- Pilih Model --" : "-- Pilih Merek Dulu --", value: "" }, ...carModels.map((m) => ({ label: m.name, value: String(m.id) }))]} value={form.car_model_id} onChange={handleSelectChange("car_model_id")} disabled={isLoading || !form.brand_id} />
                    </div>

                    <div>
                        <Label>SKU <span className="text-red-500">*</span></Label>
                        <Input name="sku" type="text" placeholder="e.g., TOY-FORT-2020-001" value={form.sku} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Title <span className="text-red-500">*</span></Label>
                        <Input type="text" placeholder="e.g., Toyota Fortuner 2020" value={form.title} onChange={handleTitleChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Slug</Label>
                        <Input name="slug" type="text" placeholder="auto-generated" value={form.slug} onChange={(e) => { const val = e.target.value; setForm((prev) => ({ ...prev, slug: generateSlug(val) })); }} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Tahun <span className="text-red-500">*</span></Label>
                        <Select options={[{ label: "-- Pilih Tahun --", value: "" }, ...yearOptions]} value={form.year} onChange={handleSelectChange("year")} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Warna <span className="text-red-500">*</span></Label>
                        <Input name="color" type="text" placeholder="e.g., Hitam, Putih, Silver" value={form.color} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Harga <span className="text-red-500">*</span></Label>
                        <Input name="price" type="text" placeholder="e.g., 450000000" value={form.price} onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Transmisi</Label>
                        <Select options={[{ label: "-- Pilih Transmisi --", value: "" }, { label: "Manual", value: "manual" }, { label: "Automatic", value: "automatic" }]} value={form.transmission} onChange={handleSelectChange("transmission")} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Bahan Bakar</Label>
                        <Select options={[{ label: "-- Pilih BBM --", value: "" }, { label: "Bensin", value: "petrol" }, { label: "Diesel", value: "diesel" }, { label: "Electric", value: "electric" }, { label: "Hybrid", value: "hybrid" }]} value={form.fuel_type} onChange={handleSelectChange("fuel_type")} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Mesin</Label>
                        <Input name="engine" type="text" placeholder="e.g., 2.4L Diesel" value={form.engine} onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Kapasitas Mesin (cc)</Label>
                        <Input name="engine_capacity" type="number" placeholder="e.g., 2400" value={form.engine_capacity} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Kilometer (km)</Label>
                        <Input name="mileage" type="number" placeholder="e.g., 45000" value={form.mileage} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Status Publikasi</Label>
                        <Select options={[{ label: "Draft", value: "draft" }, { label: "Published", value: "published" }, { label: "Archived", value: "archived" }]} value={form.publish_status} onChange={handleSelectChange("publish_status")} disabled={isLoading} />
                    </div>

                    <div className="md:col-span-3">
                        <Label>Deskripsi</Label>
                        <TextArea rows={4} placeholder="Enter product description (optional)" value={form.description} onChange={handleTextAreaChange} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Featured</Label>
                        <Select options={[{ label: "No", value: "false" }, { label: "Yes", value: "true" }]} value={String(form.featured)} onChange={handleBooleanChange("featured")} disabled={isLoading} />
                    </div>

                    <div className="md:col-span-3">
                            <Label>Gambar Produk</Label>

                            {existingImages.length > 0 && mode === "edit" && (
                                <div className="mb-4">
                                    <p className="text-sm text-gray-500 mb-2">Gambar yang sudah diupload:</p>
                                    <div className="grid grid-cols-4 gap-3">
                                        {existingImages.map((img) => (
                                            <div key={img.uuid} className={`relative rounded-lg overflow-hidden border-2 ${img.is_primary ? "border-brand-500" : "border-gray-200 dark:border-gray-700"}`}>
                                                <Image src={img.image_url} alt="Product" width={200} height={150} className="w-full h-24 object-cover" />
                                                <div className="absolute top-1 right-1 flex gap-1">
                                                    {!img.is_primary && (
                                                        <button type="button" onClick={() => setPrimaryImage(img.uuid).then(() => getProductById(productUuid!).then(d => d && setExistingImages(d.images || [])))} className="bg-white/80 rounded p-1 text-xs hover:bg-white" title="Set as primary">★</button>
                                                    )}
                                                    <button type="button" onClick={async () => { if (confirm("Hapus gambar ini?")) { await deleteImage(productUuid!, img.uuid); setExistingImages((prev) => prev.filter((i) => i.uuid !== img.uuid)); } }} className="bg-white/80 rounded p-1 text-xs text-red-600 hover:bg-white" title="Delete">✕</button>
                                                </div>
                                                {img.is_primary && <span className="absolute bottom-1 left-1 bg-brand-500 text-white text-xs px-1 rounded">Primary</span>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-6 hover:border-brand-500 dark:border-gray-700">
                                <div className="text-center">
                                    <svg className="mx-auto h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="mt-2 text-sm text-gray-500">Klik untuk pilih gambar baru (maks 5MB, format: jpeg/png/webp)</p>
                                </div>
                                <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={handleFileSelect} />
                            </label>

                            {previews.length > 0 && (
                                <div className="mt-4 grid grid-cols-4 gap-3">
                                    {previews.map((src, idx) => (
                                        <div key={idx} className="relative rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                                            <Image src={src} alt={`Preview ${idx + 1}`} width={200} height={150} className="w-full h-24 object-cover" />
                                            <button type="button" onClick={() => removeFile(idx)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600">✕</button>
                                            {idx === 0 && existingImages.length === 0 && <span className="absolute bottom-1 left-1 bg-brand-500 text-white text-xs px-1 rounded">Primary</span>}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Button variant="outline" size="sm" onClick={handleCancel} disabled={isLoading}>Cancel</Button>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading}>
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? `Create Product${selectedFiles.length > 0 ? ` (${selectedFiles.length} images)` : ""}` : "Update Product"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
