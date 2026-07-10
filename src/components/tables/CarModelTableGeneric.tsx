"use client";

import React from "react";
import { useCarModels, CarModelData } from "@/hooks/useCarModels";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function CarModelTableGeneric() {
    const { carModels, isLoading, error, fetchCarModels, deleteCarModel } = useCarModels();

    const columns: ColumnConfig<CarModelData>[] = [
        {
            key: "name",
            label: "Nama Model",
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
            key: "brand",
            label: "Merek",
            width: "150px",
            render: (_: unknown, item: CarModelData) => item.brand?.name || "-",
        },
        {
            key: "products_count",
            label: "Jumlah Produk",
            width: "120px",
            render: (value: number | undefined) => value ?? 0,
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<CarModelData>
            data={carModels}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchCarModels(1, 10)}
            onDelete={deleteCarModel}
            editHref={(id) => `/product/car-models/${id}/edit`}
            searchableFields={["name", "slug"]}
            addButtonText="Add Car Model"
            addButtonHref="/product/car-models/create"
            searchPlaceholder="Cari model mobil..."
            emptyMessage="Belum ada data model mobil"
            loadingMessage="Loading car models..."
            deleteConfirmMessage="Apakah Anda yakin ingin menghapus model ini?"
            deleteSuccessMessage="Model berhasil dihapus"
            deleteErrorMessage="Gagal menghapus model"
        />
    );
}
