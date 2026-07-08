"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";

import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const products = [
    {
        id: 1,
        image: "/images/product/product-01.jpg",
        sku: "SKU-001",
        name: "iPhone 15 Pro Max",
        category: "Smartphone",
        brand: "Apple",
        stock: 12,
        price: "Rp 22.000.000",
        status: "In Stock",
    },
    {
        id: 2,
        image: "/images/product/product-02.jpg",
        sku: "SKU-002",
        name: "Samsung S25 Ultra",
        category: "Smartphone",
        brand: "Samsung",
        stock: 4,
        price: "Rp 19.500.000",
        status: "Low Stock",
    },
    {
        id: 3,
        image: "/images/product/product-03.jpg",
        sku: "SKU-003",
        name: "Asus ROG Strix",
        category: "Laptop",
        brand: "Asus",
        stock: 0,
        price: "Rp 28.000.000",
        status: "Out Stock",
    },
];

const categories = [
    { value: "smartphone", label: "Smartphone" },
    { value: "laptop", label: "Laptop" },
];

const brands = [
    { value: "apple", label: "Apple" },
    { value: "samsung", label: "Samsung" },
    { value: "asus", label: "Asus" },
];

const statuses = [
    { value: "in_stock", label: "In Stock" },
    { value: "low_stock", label: "Low Stock" },
    { value: "out_stock", label: "Out Stock" },
];

const filterColumns = [
    "SKU",
    "Nama Produk",
    "Kategori",
    "Brand",
    "Status",
];

export default function ProductListPage() {
    const [openFilter, setOpenFilter] = useState(false);
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

    const toggleFilter = (filter: string) => {
        if (selectedFilters.includes(filter)) {
            setSelectedFilters(
                selectedFilters.filter((item) => item !== filter)
            );
        } else {
            setSelectedFilters([
                ...selectedFilters,
                filter,
            ]);
        }
    };

    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                        Daftar Produk
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Kelola seluruh data produk pada sistem katalog.
                    </p>
                </div>
            </div>

            {/* FILTER */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

                    {/* LEFT */}
                    <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">

                        {/* SEARCH */}
                        <div className="max-w-md">
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Cari Produk
                            </label>

                            <Input
                                type="text"
                                placeholder="Cari nama produk atau SKU..."
                            />
                        </div>

                        {/* FILTER BUTTON */}
                        <div className="relative">
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                Filter
                            </label>

                            <button
                                onClick={() => setOpenFilter(!openFilter)}
                                className="flex h-[44px] min-w-[130px] items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white px-4 text-sm font-medium text-brand-500 transition hover:bg-brand-50 dark:border-brand-800 dark:bg-gray-900"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2l-7 7v5l-4 2v-7L3 6V4z"
                                    />
                                </svg>

                                Filter
                            </button>

                            {/* DROPDOWN */}
                            {openFilter && (
                                <div className="absolute right-0 z-50 mt-3 w-[620px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">

                                    {/* HEADER */}
                                    <div className="border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                                        <h3 className="text-base font-semibold text-gray-800 dark:text-white">
                                            Filter Columns
                                        </h3>
                                    </div>

                                    {/* BODY */}
                                    <div className="p-5">

                                        <p className="mb-4 text-sm text-gray-500">
                                            Select columns to filter:
                                        </p>

                                        {/* FILTER CHIPS */}
                                        <div className="flex flex-wrap gap-2">

                                            {filterColumns.map((column) => {
                                                const active = selectedFilters.includes(column);

                                                return (
                                                    <button
                                                        key={column}
                                                        onClick={() => toggleFilter(column)}
                                                        className={`rounded-full border px-4 py-1.5 text-sm transition
                                    
                                    ${active
                                                                ? "border-brand-500 bg-brand-500 text-white"
                                                                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                                                            }
                                `}
                                                    >
                                                        {column}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* DYNAMIC FILTER AREA */}
                                        <div className="mt-6 rounded-xl">

                                            {selectedFilters.length === 0 ? (
                                                <p className="text-sm text-gray-500">
                                                    Select columns from the list above to add filters
                                                </p>
                                            ) : (
                                                <div className="space-y-4 text-left">

                                                    {selectedFilters.includes("SKU") && (
                                                        <div>
                                                            <label className="mb-2 block text-sm font-medium">
                                                                SKU
                                                            </label>

                                                            <Input
                                                                type="text"
                                                                placeholder="Cari SKU..."
                                                            />
                                                        </div>
                                                    )}

                                                    {selectedFilters.includes("Nama Produk") && (
                                                        <div>
                                                            <label className="mb-2 block text-sm font-medium">
                                                                Nama Produk
                                                            </label>

                                                            <Input
                                                                type="text"
                                                                placeholder="Cari nama produk..."
                                                            />
                                                        </div>
                                                    )}

                                                    {selectedFilters.includes("Brand") && (
                                                        <div>
                                                            <label className="mb-2 block text-sm font-medium">
                                                                Brand
                                                            </label>

                                                            <select className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900">
                                                                <option>Semua Brand</option>
                                                                <option>Apple</option>
                                                                <option>Samsung</option>
                                                                <option>Asus</option>
                                                            </select>
                                                        </div>
                                                    )}

                                                    {selectedFilters.includes("Kategori") && (
                                                        <div>
                                                            <label className="mb-2 block text-sm font-medium">
                                                                Kategori
                                                            </label>

                                                            <select className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900">
                                                                <option>Semua Kategori</option>
                                                                <option>Smartphone</option>
                                                                <option>Laptop</option>
                                                            </select>
                                                        </div>
                                                    )}

                                                    {selectedFilters.includes("Status") && (
                                                        <div>
                                                            <label className="mb-2 block text-sm font-medium">
                                                                Status
                                                            </label>

                                                            <select className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900">
                                                                <option>Semua Status</option>
                                                                <option>In Stock</option>
                                                                <option>Low Stock</option>
                                                                <option>Out Stock</option>
                                                            </select>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="flex items-center gap-3">
                        <Link href="/product/create">
                            <Button>
                                + Tambah Produk
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* TABLE */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="overflow-x-auto">

                    <Table>
                        <TableHeader className="border-b border-gray-100 dark:border-gray-800">

                            <TableRow>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Produk
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    SKU
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Kategori
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Brand
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Stock
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Harga
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium"
                                >
                                    Status
                                </TableCell>

                                <TableCell
                                    isHeader
                                    className="px-5 py-3 text-right font-medium"
                                >
                                    Action
                                </TableCell>

                            </TableRow>

                        </TableHeader>

                        <TableBody>

                            {products.map((product) => (
                                <TableRow
                                    key={product.id}
                                    className="border-b border-gray-100 dark:border-gray-800"
                                >

                                    <TableCell className="px-5 py-4">

                                        <div className="flex items-center gap-3">

                                            <div className="h-[50px] w-[50px] overflow-hidden rounded-xl">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    width={50}
                                                    height={50}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>

                                            <div>
                                                <p className="font-medium text-gray-800 dark:text-white">
                                                    {product.name}
                                                </p>
                                            </div>

                                        </div>

                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        {product.sku}
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        {product.category}
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        {product.brand}
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        {product.stock}
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        {product.price}
                                    </TableCell>

                                    <TableCell className="px-5 py-4">

                                        {product.status === "In Stock" && (
                                            <Badge color="success">
                                                In Stock
                                            </Badge>
                                        )}

                                        {product.status === "Low Stock" && (
                                            <Badge color="warning">
                                                Low Stock
                                            </Badge>
                                        )}

                                        {product.status === "Out Stock" && (
                                            <Badge color="error">
                                                Out Stock
                                            </Badge>
                                        )}

                                    </TableCell>

                                    <TableCell className="px-5 py-4">

                                        <div className="flex justify-end gap-2">

                                            <Button
                                                size="sm"
                                                variant="outline"
                                            >
                                                Detail
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="outline"
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="primary"
                                            >
                                                Delete
                                            </Button>

                                        </div>

                                    </TableCell>

                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>

                </div>
            </div>
        </div>
    );
}