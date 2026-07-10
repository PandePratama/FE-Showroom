"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import ComponentCard from "@/components/common/ComponentCard";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";

export default function CompanyProfileForm() {
    const { profile, isLoading, fetchProfile, updateProfile } = useCompanyProfile();

    const [form, setForm] = useState({
        company_name: "",
        about: "",
        vision: "",
        mission: "",
        address: "",
        email: "",
        phone: "",
        maps_embed: "",
    });
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [faviconFile, setFaviconFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [faviconPreview, setFaviconPreview] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => { fetchProfile(); }, [fetchProfile]);

    useEffect(() => {
        if (profile) {
            setForm({
                company_name: profile.company_name || "",
                about: profile.about || "",
                vision: profile.vision || "",
                mission: profile.mission || "",
                address: profile.address || "",
                email: profile.email || "",
                phone: profile.phone || "",
                maps_embed: profile.maps_embed || "",
            });
            setLogoPreview(profile.logo_url || null);
            setFaviconPreview(profile.favicon_url || null);
        }
    }, [profile]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleTextChange = (name: string) => (value: string) => {
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileSelect = (setFile: React.Dispatch<React.SetStateAction<File | null>>, setPreview: React.Dispatch<React.SetStateAction<string | null>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) {
            setFile(f);
            const reader = new FileReader();
            reader.onload = (ev) => setPreview(ev.target?.result as string);
            reader.readAsDataURL(f);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.company_name.trim()) { setError("Nama perusahaan tidak boleh kosong"); return; }
        setIsSaving(true);
        setError(null);
        setSuccess(null);

        try {
            const fd = new FormData();
            fd.append("company_name", form.company_name.trim());
            if (form.about) fd.append("about", form.about);
            if (form.vision) fd.append("vision", form.vision);
            if (form.mission) fd.append("mission", form.mission);
            if (form.address) fd.append("address", form.address);
            if (form.email) fd.append("email", form.email);
            if (form.phone) fd.append("phone", form.phone);
            if (form.maps_embed) fd.append("maps_embed", form.maps_embed);
            if (logoFile) fd.append("logo", logoFile);
            if (faviconFile) fd.append("favicon", faviconFile);

            await updateProfile(fd);
            setSuccess("Company profile updated successfully!");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update profile");
        } finally { setIsSaving(false); }
    };

    if (isLoading && !profile) {
        return <ComponentCard title="Company Profile"><div className="py-12 text-center text-gray-500">Loading...</div></ComponentCard>;
    }

    return (
        <ComponentCard title="Company Profile">
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
                {success && <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">{success}</div>}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <Label>Nama Perusahaan <span className="text-red-500">*</span></Label>
                        <Input name="company_name" placeholder="e.g., Showroom Mobil Bekas" value={form.company_name} onChange={handleInputChange} disabled={isSaving} />
                    </div>

                    <div>
                        <Label>Logo</Label>
                        <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-3 hover:border-brand-500">
                            <span className="text-sm text-gray-500">{logoFile ? logoFile.name : "Pilih logo (max 2MB)"}</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileSelect(setLogoFile, setLogoPreview)} />
                        </label>
                        {logoPreview && <Image src={logoPreview} alt="Logo" width={120} height={60} className="mt-2 h-12 w-auto object-contain" />}
                    </div>
                    <div>
                        <Label>Favicon</Label>
                        <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-3 hover:border-brand-500">
                            <span className="text-sm text-gray-500">{faviconFile ? faviconFile.name : "Pilih favicon (max 1MB)"}</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp,image/x-icon" className="hidden" onChange={handleFileSelect(setFaviconFile, setFaviconPreview)} />
                        </label>
                        {faviconPreview && <Image src={faviconPreview} alt="Favicon" width={32} height={32} className="mt-2 h-8 w-8 object-contain" />}
                    </div>

                    <div className="md:col-span-2">
                        <Label>Tentang Perusahaan</Label>
                        <TextArea rows={4} placeholder="Tentang perusahaan..." value={form.about} onChange={handleTextChange("about")} disabled={isSaving} />
                    </div>

                    <div>
                        <Label>Visi</Label>
                        <TextArea rows={3} placeholder="Visi perusahaan..." value={form.vision} onChange={handleTextChange("vision")} disabled={isSaving} />
                    </div>
                    <div>
                        <Label>Misi</Label>
                        <TextArea rows={3} placeholder="Misi perusahaan..." value={form.mission} onChange={handleTextChange("mission")} disabled={isSaving} />
                    </div>

                    <div className="md:col-span-2">
                        <Label>Alamat</Label>
                        <TextArea rows={2} placeholder="Alamat lengkap..." value={form.address} onChange={handleTextChange("address")} disabled={isSaving} />
                    </div>
                    <div>
                        <Label>Email</Label>
                        <Input name="email" type="email" placeholder="info@showroom.com" value={form.email} onChange={handleInputChange} disabled={isSaving} />
                    </div>
                    <div>
                        <Label>Telepon</Label>
                        <Input name="phone" placeholder="021-12345678" value={form.phone} onChange={handleInputChange} disabled={isSaving} />
                    </div>

                    <div className="md:col-span-2">
                        <Label>Google Maps Embed</Label>
                        <TextArea rows={3} placeholder="<iframe src='...'></iframe>" value={form.maps_embed} onChange={handleTextChange("maps_embed")} disabled={isSaving} />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isSaving}>
                        {isSaving ? "Saving..." : "Update Profile"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
