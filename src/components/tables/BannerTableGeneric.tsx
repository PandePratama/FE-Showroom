"use client";

import React from "react";
import Image from "next/image";
import { useBanners, BannerData } from "@/hooks/useBanners";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function BannerTableGeneric() {
    const { banners, isLoading, error, fetchBanners, deleteBanner } = useBanners();

    const columns: ColumnConfig<BannerData>[] = [
        {
            key: "image_url",
            label: "Gambar",
            width: "120px",
            render: (value: string) => (
                <div className="h-12 w-20 overflow-hidden rounded-lg bg-gray-100">
                    {value ? <Image src={value} alt="Banner" width={80} height={48} className="h-full w-full object-cover" /> : <div className="flex items-center justify-center h-full text-gray-400 text-xs">No img</div>}
                </div>
            ),
        },
        { key: "title", label: "Judul", width: "200px" },
        {
            key: "url",
            label: "URL",
            width: "200px",
            render: (value: string | null | undefined) => value ? <span className="text-brand-500 text-xs truncate block max-w-[180px]">{value}</span> : "-",
        },
        {
            key: "sort_order",
            label: "Urutan",
            width: "80px",
        },
        {
            key: "is_active",
            label: "Status",
            width: "100px",
            render: (value: boolean) => <Badge color={value ? "success" : "error"}>{value ? "Active" : "Inactive"}</Badge>,
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<BannerData>
            data={banners}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchBanners(1, 10)}
            onDelete={deleteBanner}
            editHref={(id) => `/cms/banners/${id}/edit`}
            searchableFields={["title"]}
            addButtonText="Add Banner"
            addButtonHref="/cms/banners/create"
            searchPlaceholder="Cari banner..."
            emptyMessage="Belum ada data banner"
            loadingMessage="Loading banners..."
        />
    );
}
