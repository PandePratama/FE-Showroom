"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useBanners } from "@/hooks/useBanners";

interface BannerFormProps {
    mode: "create" | "edit";
    bannerId?: string;
}

export default function BannerForm({ mode, bannerId }: BannerFormProps) {
    const router = useRouter();
    const { getBannerById, createBanner, updateBanner } = useBanners();

    const [form, setForm] = useState({
        title: "",
        url: "",
        publish_start: "",
        publish_end: "",
        sort_order: "0",
        is_active: true,
    });
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && bannerId) {
            const fetch = async () => {
                setIsFetching(true);
                try {
                    const data = await getBannerById(bannerId);
                    if (data) {
                        setForm({
                            title: data.title,
                            url: data.url || "",
                            publish_start: data.publish_start || "",
                            publish_end: data.publish_end || "",
                            sort_order: String(data.sort_order),
                            is_active: data.is_active,
                        });
                        setPreview(data.image_url);
                    } else setError("Banner not found");
                } catch (err) {
                    setError(err instanceof Error ? err.message : "Failed to fetch banner");
                } finally { setIsFetching(false); }
            };
            fetch();
        }
    }, [mode, bannerId, getBannerById]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) {
            if (!["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size > 5 * 1024 * 1024) {
                setError("File tidak valid. Maks 5MB, format: jpeg/png/webp");
                return;
            }
            setFile(f);
            const reader = new FileReader();
            reader.onload = (ev) => setPreview(ev.target?.result as string);
            reader.readAsDataURL(f);
        }
        setError(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setError(null);
    };

    const handleSelectChange = (name: string) => (value: string | number) => {
        setForm((prev) => ({ ...prev, [name]: name === "is_active" ? String(value) === "true" : value }));
        setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.title.trim()) { setError("Judul banner tidak boleh kosong"); return; }
        if (mode === "create" && !file) { setError("Gambar banner wajib diupload"); return; }

        setIsLoading(true);
        setError(null);

        try {
            const fd = new FormData();
            fd.append("title", form.title.trim());
            if (file) fd.append("image", file);
            if (form.url.trim()) fd.append("url", form.url.trim());
            if (form.publish_start) fd.append("publish_start", form.publish_start);
            if (form.publish_end) fd.append("publish_end", form.publish_end);
            fd.append("sort_order", form.sort_order || "0");
            fd.append("is_active", String(form.is_active));

            if (mode === "create") {
                await createBanner(fd);
                router.push("/cms/banners");
            } else {
                if (!bannerId) return;
                await updateBanner(bannerId, fd);
                router.push("/cms/banners");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${mode} banner`);
        } finally { setIsLoading(false); }
    };

    if (isFetching) {
        return <ComponentCard title={mode === "create" ? "Add Banner" : "Edit Banner"}><div className="py-12 text-center text-gray-500">Loading...</div></ComponentCard>;
    }

    return (
        <ComponentCard title={mode === "create" ? "Add Banner" : "Edit Banner"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <Label>Judul Banner <span className="text-red-500">*</span></Label>
                        <Input name="title" placeholder="e.g., Promo Akhir Tahun" value={form.title} onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div className="md:col-span-2">
                        <Label>Gambar {mode === "create" && <span className="text-red-500">*</span>}</Label>
                        <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 hover:border-brand-500 dark:border-gray-700">
                            <span className="text-sm text-gray-500">{file ? file.name : "Klik untuk pilih gambar (max 5MB, jpeg/png/webp)"}</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileSelect} />
                        </label>
                        {preview && (
                            <div className="mt-3 relative w-full max-h-48 overflow-hidden rounded-lg border">
                                <Image src={preview} alt="Preview" width={640} height={200} className="w-full object-cover max-h-48" />
                            </div>
                        )}
                    </div>

                    <div>
                        <Label>URL Tujuan</Label>
                        <Input name="url" placeholder="https://example.com/promo" value={form.url} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Urutan Tampil</Label>
                        <Input name="sort_order" type="number" placeholder="0" value={form.sort_order} onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Mulai Tampil</Label>
                        <Input name="publish_start" type="datetime-local" value={form.publish_start} onChange={handleInputChange} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Selesai Tampil</Label>
                        <Input name="publish_end" type="datetime-local" value={form.publish_end} onChange={handleInputChange} disabled={isLoading} />
                    </div>

                    <div>
                        <Label>Status</Label>
                        <Select options={[{ label: "Active", value: "true" }, { label: "Inactive", value: "false" }]} value={String(form.is_active)} onChange={handleSelectChange("is_active")} disabled={isLoading} />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Button variant="outline" size="sm" onClick={() => router.back()} disabled={isLoading}>Cancel</Button>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading}>
                        {isLoading ? (mode === "create" ? "Creating..." : "Updating...") : mode === "create" ? "Create Banner" : "Update Banner"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
