"use client";

import React from "react";
import { usePermissions, PermissionData } from "@/hooks/usePermissions";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function PermissionTableGeneric() {
    const { permissions, isLoading, error, fetchPermissions, deletePermission } = usePermissions();

    const columns: ColumnConfig<PermissionData>[] = [
        {
            key: "name",
            label: "Nama",
            width: "150px",
        },
        {
            key: "slug",
            label: "Slug",
            width: "150px",
            render: (value: string) => (
                <code className="bg-gray-100 dark:bg-white/[0.05] px-2 py-1 rounded text-xs">
                    {value}
                </code>
            ),
        },
        {
            key: "description",
            label: "Deskripsi",
            width: "300px",
        },
        {
            key: "roles",
            label: "Roles",
            width: "200px",
            render: (value: string[] | undefined) => {
                if (!value || value.length === 0) {
                    return <span className="text-gray-400">Tidak ada</span>;
                }
                return (
                    <div className="flex flex-wrap gap-2">
                        {value.slice(0, 3).map((role, idx) => (
                            <Badge key={idx} color="info">{role}</Badge>
                        ))}
                        {value.length > 3 && (
                            <Badge color="dark">+{value.length - 3}</Badge>
                        )}
                    </div>
                );
            },
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<PermissionData>
            data={permissions}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchPermissions(1, 10)}
            onDelete={deletePermission}
            editHref={(id) => `/user-management/permission/${id}/edit`}
            searchableFields={["name", "slug", "description"]}
            addButtonText="Add Permission"
            addButtonHref="/user-management/permission/create"
            searchPlaceholder="Cari permission..."
            emptyMessage="Belum ada data permission"
            loadingMessage="Loading permissions..."
            deleteConfirmMessage="Apakah Anda yakin ingin menghapus permission ini?"
            deleteSuccessMessage="Permission berhasil dihapus"
            deleteErrorMessage="Gagal menghapus permission"
        />
    );
}
