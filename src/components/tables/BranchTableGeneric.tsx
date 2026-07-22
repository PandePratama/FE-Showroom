"use client";

import React from "react";
import Image from "next/image";
import { useBranches, BranchData } from "@/hooks/useBranches";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function BranchTableGeneric() {
    const { branches, isLoading, error, fetchBranches, deleteBranch } = useBranches();

    const columns: ColumnConfig<BranchData>[] = [
        {
            key: "image_url",
            label: "Foto",
            width: "80px",
            render: (value: string | null | undefined) => value
              ? <Image src={value} alt="Foto Showroom" width={60} height={40} className="h-10 w-16 rounded-lg object-cover" unoptimized />
              : <div className="h-10 w-16 rounded-lg bg-gray-100" />,
        },
        {
            key: "name",
            label: "Nama Cabang",
            width: "180px",
        },
        {
            key: "code",
            label: "Kode",
            width: "100px",
        },
        {
            key: "city",
            label: "Kota",
            width: "130px",
        },
        {
            key: "province",
            label: "Provinsi",
            width: "130px",
        },
        {
            key: "address",
            label: "Alamat",
            width: "250px",
        },
        {
            key: "phone",
            label: "Telepon",
            width: "150px",
            render: (value: string | undefined) => value || "-",
        },
        {
            key: "email",
            label: "Email",
            width: "200px",
            render: (value: string | undefined) => value || "-",
        },
        {
            key: "is_active",
            label: "Status",
            width: "100px",
            render: (value: boolean) => (
                <Badge color={value ? "success" : "error"}>
                    {value ? "Active" : "Inactive"}
                </Badge>
            ),
        },
    ];

    return (
        <DataTable<BranchData>
            data={branches}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchBranches(1, 10)}
            onDelete={deleteBranch}
            editHref={(id) => `/user-management/branch/${id}/edit`}
            searchableFields={["name", "code", "city", "province", "address"]}
            addButtonText="Add Branch"
            addButtonHref="/user-management/branch/create"
            searchPlaceholder="Cari cabang..."
            emptyMessage="Belum ada data cabang"
            loadingMessage="Loading branches..."
            deleteConfirmMessage="Apakah Anda yakin ingin menghapus cabang ini?"
            deleteSuccessMessage="Cabang berhasil dihapus"
            deleteErrorMessage="Gagal menghapus cabang"
        />
    );
}
