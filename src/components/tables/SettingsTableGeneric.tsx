"use client";

import React from "react";
import { useSettings, SettingData } from "@/hooks/useSettings";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function SettingsTableGeneric() {
    const { settings, isLoading, error, fetchSettings, deleteSetting } = useSettings();

    const columns: ColumnConfig<SettingData>[] = [
        { key: "key", label: "Key", width: "200px" },
        { key: "value", label: "Value", width: "300px" },
        { key: "type", label: "Type", width: "100px" },
        {
            key: "is_public",
            label: "Public",
            width: "80px",
            render: (value: boolean) => <Badge color={value ? "success" : "dark"}>{value ? "Yes" : "No"}</Badge>,
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<SettingData>
            data={settings}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchSettings(1, 10)}
            onDelete={deleteSetting}
            editHref={(id) => `/cms/settings/${id}/edit`}
            searchableFields={["key", "value"]}
            addButtonText="Add Setting"
            addButtonHref="/cms/settings/create"
            searchPlaceholder="Cari setting..."
            emptyMessage="Belum ada data setting"
            loadingMessage="Loading settings..."
        />
    );
}
