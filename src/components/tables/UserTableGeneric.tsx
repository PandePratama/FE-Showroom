"use client";

import React from "react";
import { useUsers, UserData } from "@/hooks/useUsers";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function UserTableGeneric() {
    const { users, isLoading, error, fetchUsers, deleteUser } = useUsers();

    const columns: ColumnConfig<UserData>[] = [
        {
            key: "name",
            label: "Nama",
            width: "200px",
        },
        {
            key: "email",
            label: "Email",
            width: "250px",
        },
        {
            key: "is_active",
            label: "Status",
            width: "120px",
            render: (value: boolean) => (
                <Badge color={value ? "success" : "error"}>
                    {value ? "Active" : "Inactive"}
                </Badge>
            ),
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<UserData>
            data={users}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchUsers(1, 10)}
            onDelete={deleteUser}
            editHref={(id) => `/user-management/user/${id}/edit`}
            searchableFields={["name", "email"]}
            addButtonText="Add User"
            addButtonHref="/user-management/user/create"
            searchPlaceholder="Cari user..."
            emptyMessage="Belum ada data user"
            loadingMessage="Loading users..."
        />
    );
}
