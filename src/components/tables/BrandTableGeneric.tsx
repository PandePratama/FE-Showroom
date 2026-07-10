"use client";

import React from "react";
import { useBrands, BrandData } from "@/hooks/useBrands";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function BrandTableGeneric() {
    const { brands, isLoading, error, fetchBrands, deleteBrand } = useBrands();

    const columns: ColumnConfig<BrandData>[] = [
        {
            key: "name",
            label: "Nama Merek",
            width: "180px",
        },
        {
            key: "slug",
            label: "Slug",
            width: "150px",
            render: (value: string) => (
                <code className="bg-gray-100 dark:bg-white/[0.05] px-2 py-1 rounded text-xs">{value}</code>
            ),
        },
        {
            key: "products_count",
            label: "Jumlah Produk",
            width: "120px",
            render: (value: number | undefined) => value ?? 0,
        },
        {
            key: "description",
            label: "Deskripsi",
            width: "250px",
            render: (value: string | undefined) => value || "-",
        },
        {
            key: "is_active",
            label: "Status",
            width: "100px",
            render: (value: boolean) => (
                <Badge color={value ? "success" : "error"}>{value ? "Active" : "Inactive"}</Badge>
            ),
        },
    ];

    return (
        <DataTable<BrandData>
            data={brands}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchBrands(1, 10)}
            onDelete={deleteBrand}
            editHref={(id) => `/product/brands/${id}/edit`}
            searchableFields={["name", "slug"]}
            addButtonText="Add Brand"
            addButtonHref="/product/brands/create"
            searchPlaceholder="Cari merek..."
            emptyMessage="Belum ada data merek"
            loadingMessage="Loading brands..."
            deleteConfirmMessage="Apakah Anda yakin ingin menghapus merek ini?"
            deleteSuccessMessage="Merek berhasil dihapus"
            deleteErrorMessage="Gagal menghapus merek"
        />
    );
}
