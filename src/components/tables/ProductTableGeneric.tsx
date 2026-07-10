"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useProducts, ProductData } from "@/hooks/useProducts";
import Badge from "../ui/badge/Badge";
import Button from "../ui/button/Button";
import { PencilIcon, TrashBinIcon, EyeIcon } from "@/icons";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
}

function statusBadge(status: string) {
    const map: Record<string, { color: "success" | "warning" | "error" | "info"; label: string }> = {
        published: { color: "success", label: "Published" },
        draft: { color: "warning", label: "Draft" },
        archived: { color: "error", label: "Archived" },
    };
    const s = map[status] || { color: "info" as const, label: status };
    return <Badge color={s.color}>{s.label}</Badge>;
}

export default function ProductTableGeneric() {
    const { products, isLoading, error, fetchProducts, deleteProduct } = useProducts();

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                <span>Error: {error}</span>
                <button onClick={() => fetchProducts()} className="ml-3 px-3 py-1 rounded bg-red-600 text-white text-sm">Retry</button>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="border-b border-gray-100 dark:border-gray-800">
                        <TableRow>
                            <TableCell isHeader className="px-5 py-3 font-medium">Thumbnail</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">SKU</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Nama Produk</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Merek</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Model</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Tahun</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Harga</TableCell>
                            <TableCell isHeader className="px-5 py-3 font-medium">Status</TableCell>
                            <TableCell isHeader className="px-5 py-3 text-right font-medium">Action</TableCell>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {isLoading && products.length === 0 ? (
                            <TableRow>
                                <TableCell className="px-5 py-12 text-center text-gray-500" colSpan={9}>
                                    Loading products...
                                </TableCell>
                            </TableRow>
                        ) : products.length === 0 ? (
                            <TableRow>
                                <TableCell className="px-5 py-12 text-center text-gray-500" colSpan={9}>
                                    Belum ada data produk
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product) => (
                                <TableRow key={product.uuid} className="border-b border-gray-100 dark:border-gray-800">
                                    <TableCell className="px-5 py-4">
                                        <div className="h-[50px] w-[50px] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                                            {product.primary_image ? (
                                                <Image src={product.primary_image.image_url} alt={product.title} width={50} height={50} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex items-center justify-center h-full text-gray-400 text-xs">No img</div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{product.sku}</TableCell>
                                    <TableCell className="px-5 py-4">
                                        <p className="font-medium text-gray-800 dark:text-white">{product.title}</p>
                                    </TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{product.brand?.name || "-"}</TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{product.car_model?.name || "-"}</TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{product.year}</TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{formatPrice(product.price)}</TableCell>
                                    <TableCell className="px-5 py-4 text-sm">{statusBadge(product.publish_status)}</TableCell>
                                    <TableCell className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <Link href={`/product/products/${product.uuid}`}>
                                                <Button size="sm" variant="outline"><EyeIcon className="h-4 w-4" /></Button>
                                            </Link>
                                            <Link href={`/product/products/${product.uuid}/edit`}>
                                                <Button size="sm" variant="outline"><PencilIcon className="h-4 w-4" /></Button>
                                            </Link>
                                            <Button size="sm" variant="outline" onClick={() => {
                                                if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
                                                    deleteProduct(product.uuid);
                                                }
                                            }}>
                                                <TrashBinIcon className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
