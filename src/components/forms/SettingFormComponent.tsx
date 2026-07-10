"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import ComponentCard from "@/components/common/ComponentCard";
import { useSettings } from "@/hooks/useSettings";

interface SettingFormProps {
    mode: "create" | "edit";
    settingId?: string;
}

export default function SettingForm({ mode, settingId }: SettingFormProps) {
    const router = useRouter();
    const { getSettingById, createSetting, updateSetting } = useSettings();

    const [form, setForm] = useState({ key: "", value: "", type: "string", is_public: true });
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(mode === "edit");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (mode === "edit" && settingId) {
            const fetch = async () => {
                setIsFetching(true);
                try {
                    const data = await getSettingById(settingId);
                    if (data) setForm({ key: data.key, value: data.value, type: data.type, is_public: data.is_public });
                    else setError("Setting not found");
                } catch (err) { setError(err instanceof Error ? err.message : "Failed to fetch"); }
                finally { setIsFetching(false); }
            };
            fetch();
        }
    }, [mode, settingId, getSettingById]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.key.trim()) { setError("Key tidak boleh kosong"); return; }
        setIsLoading(true);
        setError(null);
        try {
            if (mode === "create") {
                await createSetting({ key: form.key.trim(), value: form.value, type: form.type, is_public: form.is_public });
                router.push("/cms/settings");
            } else {
                if (!settingId) return;
                await updateSetting(settingId, { value: form.value, type: form.type, is_public: form.is_public });
                router.push("/cms/settings");
            }
        } catch (err) { setError(err instanceof Error ? err.message : `Failed to ${mode}`); }
        finally { setIsLoading(false); }
    };

    if (isFetching) return <ComponentCard title={mode === "create" ? "Add Setting" : "Edit Setting"}><div className="py-12 text-center text-gray-500">Loading...</div></ComponentCard>;

    return (
        <ComponentCard title={mode === "create" ? "Add Setting" : "Edit Setting"}>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {mode === "create" && (
                        <div>
                            <Label>Key <span className="text-red-500">*</span></Label>
                            <Input placeholder="e.g., site_name, whatsapp_number" value={form.key} onChange={(e) => setForm((p) => ({ ...p, key: e.target.value }))} disabled={isLoading} />
                        </div>
                    )}
                    <div className={mode === "edit" ? "md:col-span-2" : ""}>
                        <Label>Key</Label>
                        <Input value={form.key} disabled />
                    </div>
                    <div className="md:col-span-2">
                        <Label>Value <span className="text-red-500">*</span></Label>
                        <TextArea rows={3} placeholder="Setting value" value={form.value} onChange={(v) => setForm((p) => ({ ...p, value: v }))} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Type</Label>
                        <Select options={[{ label: "string", value: "string" }, { label: "text", value: "text" }, { label: "number", value: "number" }, { label: "boolean", value: "boolean" }]} value={form.type} onChange={(v) => setForm((p) => ({ ...p, type: String(v) }))} disabled={isLoading} />
                    </div>
                    <div>
                        <Label>Public</Label>
                        <Select options={[{ label: "Yes (accessible via public API)", value: "true" }, { label: "No", value: "false" }]} value={String(form.is_public)} onChange={(v) => setForm((p) => ({ ...p, is_public: String(v) === "true" }))} disabled={isLoading} />
                    </div>
                </div>
                <div className="flex items-center justify-end gap-3">
                    <Button variant="outline" size="sm" onClick={() => router.back()} disabled={isLoading}>Cancel</Button>
                    <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-white" disabled={isLoading}>
                        {isLoading ? "Saving..." : mode === "create" ? "Create Setting" : "Update Setting"}
                    </Button>
                </div>
            </form>
        </ComponentCard>
    );
}
