"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useDashboard } from "@/hooks/useDashboard";
import Badge from "@/components/ui/badge/Badge";

function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
}

export default function DashboardPage() {
    const { stats, isLoading, error, fetchStats } = useDashboard();

    useEffect(() => { fetchStats(); }, [fetchStats]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Overview sistem showroom mobil</p>
            </div>

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                    {error}
                    <button onClick={fetchStats} className="ml-3 text-sm underline">Retry</button>
                </div>
            )}

            {/* STAT CARDS */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                    { label: "Total Brands", value: stats?.total_brands ?? "-", color: "bg-blue-500" },
                    { label: "Total Models", value: stats?.total_car_models ?? "-", color: "bg-green-500" },
                    { label: "Total Products", value: stats?.total_products ?? "-", color: "bg-purple-500" },
                    { label: "Total Users", value: stats?.total_users ?? "-", color: "bg-orange-500" },
                ].map((card) => (
                    <div key={card.label} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{isLoading ? "..." : String(card.value)}</p>
                            </div>
                            <div className={`h-12 w-12 rounded-xl ${card.color} flex items-center justify-center text-white text-lg font-bold`}>
                                {String(card.value).charAt(0) || "0"}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* PRODUCTS BY STATUS & BRAND */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Products by Status</h3>
                    {stats?.products_by_status ? (
                        <div className="space-y-3">
                            {Object.entries(stats.products_by_status).map(([status, count]) => {
                                const total = Object.values(stats.products_by_status).reduce((a, b) => a + b, 0);
                                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                                const colors: Record<string, string> = { draft: "bg-yellow-400", published: "bg-green-500", archived: "bg-gray-400" };
                                return (
                                    <div key={status}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="capitalize text-gray-700 dark:text-gray-300">{status}</span>
                                            <span className="text-gray-500">{count} ({pct}%)</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full dark:bg-gray-700">
                                            <div className={`h-2 rounded-full ${colors[status] || "bg-blue-500"}`} style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : isLoading ? <p className="text-gray-400 text-sm">Loading...</p> : <p className="text-gray-400 text-sm">No data</p>}
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Products by Brand</h3>
                    {stats?.products_by_brand && stats.products_by_brand.length > 0 ? (
                        <div className="space-y-3">
                            {stats.products_by_brand.map((item) => (
                                <div key={item.brand} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{item.brand}</span>
                                    <Badge color="primary">{item.total} products</Badge>
                                </div>
                            ))}
                        </div>
                    ) : isLoading ? <p className="text-gray-400 text-sm">Loading...</p> : <p className="text-gray-400 text-sm">No data</p>}
                </div>
            </div>

            {/* RECENT PRODUCTS */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Recent Products</h3>
                {stats?.recent_products && stats.recent_products.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-gray-800">
                                    <th className="text-left py-3 px-2 font-medium text-gray-500">Product</th>
                                    <th className="text-left py-3 px-2 font-medium text-gray-500">Brand</th>
                                    <th className="text-left py-3 px-2 font-medium text-gray-500">Model</th>
                                    <th className="text-left py-3 px-2 font-medium text-gray-500">Price</th>
                                    <th className="text-left py-3 px-2 font-medium text-gray-500">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recent_products.map((p) => (
                                    <tr key={p.uuid} className="border-b border-gray-100 dark:border-gray-800">
                                        <td className="py-3 px-2">
                                            <div className="flex items-center gap-3">
                                                {p.primary_image ? (
                                                    <Image src={p.primary_image} alt={p.title} width={40} height={30} className="h-8 w-12 rounded object-cover" />
                                                ) : <div className="h-8 w-12 rounded bg-gray-100" />}
                                                <span className="font-medium text-gray-800 dark:text-white truncate max-w-[200px]">{p.title}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-2 text-gray-500">{p.brand}</td>
                                        <td className="py-3 px-2 text-gray-500">{p.car_model}</td>
                                        <td className="py-3 px-2 text-gray-800 dark:text-white font-medium">{formatPrice(p.price)}</td>
                                        <td className="py-3 px-2">
                                            <Badge color={p.publish_status === "published" ? "success" : p.publish_status === "draft" ? "warning" : "error"}>
                                                {p.publish_status}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : isLoading ? <p className="text-gray-400 text-sm">Loading...</p> : <p className="text-gray-400 text-sm">No recent products</p>}
            </div>
        </div>
    );
}
