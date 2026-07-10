"use client";

import React, { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import Button from "../ui/button/Button";
import { PencilIcon, TrashBinIcon } from "@/icons";
import Link from "next/link";

export interface ColumnConfig<T> {
    key: keyof T;
    label: string;
    width?: string;
    render?: (value: any, item: T) => React.ReactNode;
    sortable?: boolean;
}

export interface DataTableProps<T extends { id: string | number }> {
    data: T[];
    columns: ColumnConfig<T>[];
    isLoading: boolean;
    error: string | null;
    onRefresh: () => void;
    onDelete: (id: string | number) => Promise<void>;
    editHref: (id: string | number) => string;
    searchableFields: (keyof T)[];
    addButtonText: string;
    addButtonHref: string;
    searchPlaceholder: string;
    emptyMessage: string;
    loadingMessage: string;
    deleteConfirmMessage?: string;
    deleteSuccessMessage?: string;
    deleteErrorMessage?: string;
    showActions?: boolean;
}

export default function DataTable<T extends { id: string | number }>({
    data,
    columns,
    isLoading,
    error,
    onRefresh,
    onDelete,
    editHref,
    searchableFields,
    addButtonText,
    addButtonHref,
    searchPlaceholder,
    emptyMessage,
    loadingMessage,
    deleteConfirmMessage = "Apakah Anda yakin ingin menghapus item ini?",
    deleteSuccessMessage = "Item berhasil dihapus",
    deleteErrorMessage = "Gagal menghapus item",
    showActions = true,
}: DataTableProps<T>) {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredData, setFilteredData] = useState(data);

    useEffect(() => {
        const filtered = data.filter((item) =>
            searchableFields.some((field) => {
                const value = item[field];
                if (value === null || value === undefined) return false;
                return String(value)
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());
            })
        );
        setFilteredData(filtered);
    }, [data, searchTerm, searchableFields]);

    const handleDelete = async (id: string | number) => {
        if (!confirm(deleteConfirmMessage)) {
            return;
        }

        try {
            await onDelete(id);
            alert(deleteSuccessMessage);
        } catch (error) {
            alert(
                `${deleteErrorMessage}: ${error instanceof Error ? error.message : "Unknown error"}`
            );
        }
    };

    if (error) {
        return (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 dark:border-white/[0.05] dark:bg-white/[0.03]">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                    <span>Error: {error}</span>
                    <button
                        onClick={onRefresh}
                        className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 text-sm"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/[0.05]">
                {/* SEARCH */}
                <div className="w-full max-w-sm">
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-sm text-gray-800 outline-none transition focus:border-brand-500 dark:border-white/[0.05] dark:bg-white/[0.03] dark:text-white/90"
                    />
                </div>

                <div className="flex items-center gap-3">
                    {/* REFRESH */}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={onRefresh}
                        disabled={isLoading}
                        className="border-gray-300 dark:border-white/[0.05]"
                    >
                        {isLoading ? "Loading..." : "Refresh"}
                    </Button>

                    {/* ADD */}
                    <Link href={addButtonHref}>
                        <Button
                            size="sm"
                            className="bg-brand-500 text-white hover:bg-brand-600"
                        >
                            {addButtonText}
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="max-w-full overflow-x-auto">
                <div className="min-w-[1102px]">
                    {isLoading && data.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                            <div className="text-center">
                                <div className="animate-spin mb-4">
                                    <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
                                </div>
                                <p className="text-gray-500">{loadingMessage}</p>
                            </div>
                        </div>
                    ) : filteredData.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                            <p className="text-gray-500">
                                {data.length === 0 ? emptyMessage : "Tidak ada data yang cocok"}
                            </p>
                        </div>
                    ) : (
                        <Table>
                            {/* Table Header */}
                            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                <TableRow>
                                    {columns.map((column) => (
                                        <TableCell
                                            key={String(column.key)}
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                            style={{ width: column.width }}
                                        >
                                            {column.label}
                                        </TableCell>
                                    ))}
                                    {showActions && (
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Action
                                        </TableCell>
                                    )}
                                </TableRow>
                            </TableHeader>

                            {/* Table Body */}
                            <TableBody>
                                {filteredData.map((item) => (
                                    <TableRow
                                        key={item.id}
                                        className="border-b border-gray-100 hover:bg-gray-50 dark:border-white/[0.05] dark:hover:bg-white/[0.03]"
                                    >
                                        {columns.map((column) => (
                                            <TableCell
                                                key={String(column.key)}
                                                className="px-5 py-4 text-theme-sm text-gray-600 dark:text-gray-400"
                                                style={{ width: column.width }}
                                            >
                                                {column.render
                                                    ? column.render(item[column.key], item)
                                                    : String(item[column.key] || "-")}
                                            </TableCell>
                                        ))}
                                        {showActions && (
                                            <TableCell className="px-5 py-4 text-theme-sm">
                                                <div className="flex items-center gap-2">
                                                    <Link href={editHref(item.id)}>
                                                        <button
                                                            type="button"
                                                            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white p-2 text-center text-theme-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-white/[0.05] dark:bg-white/[0.03] dark:text-white/90 dark:hover:bg-white/[0.08]"
                                                        >
                                                            <PencilIcon className="h-5 w-5" />
                                                        </button>
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(item.id)}
                                                        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white p-2 text-center text-theme-sm font-medium text-red-600 hover:bg-red-50 dark:border-white/[0.05] dark:bg-white/[0.03] dark:text-red-400 dark:hover:bg-white/[0.08]"
                                                    >
                                                        <TrashBinIcon className="h-5 w-5" />
                                                    </button>
                                                </div>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </div>
        </div>
    );
}
