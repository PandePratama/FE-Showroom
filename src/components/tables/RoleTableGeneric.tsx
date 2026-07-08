"use client";

import React from "react";
import { useRoles, RoleData } from "@/hooks/useRoles";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function RoleTableGeneric() {
    const { roles, isLoading, error, fetchRoles, deleteRole } = useRoles();

    const columns: ColumnConfig<RoleData>[] = [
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
            width: "250px",
        },
        {
            key: "permissions",
            label: "Permissions",
            width: "200px",
            render: (value: string[] | undefined) => {
                if (!value || value.length === 0) {
                    return <span className="text-gray-400">Tidak ada</span>;
                }
                return (
                    <div className="flex flex-wrap gap-2">
                        {value.slice(0, 3).map((permission, idx) => (
                            <Badge key={idx} color="primary">{permission}</Badge>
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
        <DataTable<RoleData>
            data={roles}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchRoles(1, 10)}
            onDelete={deleteRole}
            editHref={(id) => `/user-management/role/${id}/edit`}
            searchableFields={["name", "slug", "description"]}
            addButtonText="Add Role"
            addButtonHref="/user-management/role/create"
            searchPlaceholder="Cari role..."
            emptyMessage="Belum ada data role"
            loadingMessage="Loading roles..."
            deleteConfirmMessage="Apakah Anda yakin ingin menghapus role ini?"
            deleteSuccessMessage="Role berhasil dihapus"
            deleteErrorMessage="Gagal menghapus role"
        />
    );
}
