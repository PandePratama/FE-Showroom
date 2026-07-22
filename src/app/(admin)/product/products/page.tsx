"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import ProductTable from "@/components/tables/ProductTableGeneric";
import { useBrands } from "@/hooks/useBrands";
import { useBranches } from "@/hooks/useBranches";
import { useProducts } from "@/hooks/useProducts";

export default function ProductListPage() {
    const [openFilter, setOpenFilter] = useState(false);
    const [search, setSearch] = useState("");
    const [filterBrand, setFilterBrand] = useState("");
    const [filterTransmission, setFilterTransmission] = useState("");
    const [filterFuel, setFilterFuel] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [filterBranch, setFilterBranch] = useState("");

    const { brands } = useBrands();
    const { branches } = useBranches();
    const { fetchProducts, isLoading } = useProducts();

    const applyFilters = () => {
        const filters: Record<string, string | number | boolean> = {};
        if (search) filters.search = search;
        if (filterBrand) filters.brand_id = filterBrand;
        if (filterTransmission) filters.transmission = filterTransmission;
        if (filterFuel) filters.fuel_type = filterFuel;
        if (filterStatus) filters.publish_status = filterStatus;
        if (filterBranch) filters.branch_id = filterBranch;
        fetchProducts(1, 10, filters);
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") applyFilters();
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Daftar Produk</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Kelola seluruh data produk pada sistem katalog.</p>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
                        <div className="max-w-md">
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">Cari Produk</label>
                            <Input type="text" placeholder="Cari nama produk atau SKU..." value={search} onChange={handleSearch} onKeyDown={handleKeyDown} />
                        </div>

                        <div className="relative">
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">Filter</label>
                            <button
                                onClick={() => setOpenFilter(!openFilter)}
                                className="flex h-[44px] min-w-[130px] items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white px-4 text-sm font-medium text-brand-500 transition hover:bg-brand-50 dark:border-brand-800 dark:bg-gray-900"
                            >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2l-7 7v5l-4 2v-7L3 6V4z" />
                                </svg>
                                Filter
                            </button>

                            {openFilter && (
                                <div className="absolute right-0 z-50 mt-3 w-[320px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
                                    <div className="border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                                        <h3 className="text-base font-semibold text-gray-800 dark:text-white">Filter Produk</h3>
                                    </div>
                                    <div className="space-y-4 p-5">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium">Merek</label>
                                            <select
                                                value={filterBrand}
                                                onChange={(e) => setFilterBrand(e.target.value)}
                                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900"
                                            >
                                                <option value="">Semua Merek</option>
                                                {brands.map((b) => (
                                                    <option key={b.uuid || b.id} value={b.uuid || b.id}>{b.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-medium">Transmisi</label>
                                            <select
                                                value={filterTransmission}
                                                onChange={(e) => setFilterTransmission(e.target.value)}
                                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900"
                                            >
                                                <option value="">Semua Transmisi</option>
                                                <option value="manual">Manual</option>
                                                <option value="automatic">Automatic</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-medium">Bahan Bakar</label>
                                            <select
                                                value={filterFuel}
                                                onChange={(e) => setFilterFuel(e.target.value)}
                                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900"
                                            >
                                                <option value="">Semua BBM</option>
                                                <option value="petrol">Bensin</option>
                                                <option value="diesel">Diesel</option>
                                                <option value="electric">Electric</option>
                                                <option value="hybrid">Hybrid</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-medium">Status</label>
                                            <select
                                                value={filterStatus}
                                                onChange={(e) => setFilterStatus(e.target.value)}
                                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900"
                                            >
                                                <option value="">Semua Status</option>
                                                <option value="draft">Draft</option>
                                                <option value="published">Published</option>
                                                <option value="archived">Archived</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-sm font-medium">Cabang</label>
                                            <select
                                                value={filterBranch}
                                                onChange={(e) => setFilterBranch(e.target.value)}
                                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm dark:border-gray-700 dark:bg-gray-900"
                                            >
                                                <option value="">Semua Cabang</option>
                                                {branches.map((b) => (
                                                    <option key={b.id} value={b.id}>{b.name} ({b.code})</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" onClick={applyFilters} disabled={isLoading}>Apply</Button>
                                            <Button size="sm" variant="outline" onClick={() => { setFilterBrand(""); setFilterTransmission(""); setFilterFuel(""); setFilterStatus(""); setFilterBranch(""); setSearch(""); fetchProducts(1, 10); }}>Reset</Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/product/products/create">
                            <Button>+ Tambah Produk</Button>
                        </Link>
                    </div>
                </div>
            </div>

            <ProductTable />
        </div>
    );
}
