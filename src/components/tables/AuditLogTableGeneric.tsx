"use client";

import React, { useState } from "react";
import { useAuditLogs, AuditLogData } from "@/hooks/useAuditLogs";
import Badge from "../ui/badge/Badge";
import Button from "../ui/button/Button";
import {
    Table, TableBody, TableCell, TableHeader, TableRow,
} from "@/components/ui/table";

function actionBadge(action: string) {
    const map: Record<string, { color: "success" | "error" | "warning" | "info"; label: string }> = {
        created: { color: "success", label: "Created" },
        updated: { color: "warning", label: "Updated" },
        deleted: { color: "error", label: "Deleted" },
    };
    return <Badge color={map[action]?.color || "info"}>{map[action]?.label || action}</Badge>;
}

function methodBadge(method: string) {
    const map: Record<string, "success" | "warning" | "error" | "info"> = {
        GET: "success", POST: "warning", PUT: "info", DELETE: "error",
    };
    return <Badge color={map[method] || "info"}>{method}</Badge>;
}

export default function AuditLogTableGeneric() {
    const { logs, isLoading, error, fetchLogs } = useAuditLogs();
    const [selected, setSelected] = useState<AuditLogData | null>(null);
    const [filterModule, setFilterModule] = useState("");
    const [filterAction, setFilterAction] = useState("");

    const applyFilters = () => {
        const f: Record<string, string> = {};
        if (filterModule) f.module = filterModule;
        if (filterAction) f.action = filterAction;
        fetchLogs(1, 20, f);
    };

    if (error) {
        return <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">Error: {error}</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
                <select value={filterModule} onChange={(e) => setFilterModule(e.target.value)} className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm dark:border-gray-700 dark:bg-gray-900">
                    <option value="">Semua Modul</option>
                    <option value="product">Product</option>
                    <option value="user">User</option>
                    <option value="brand">Brand</option>
                    <option value="car-model">Car Model</option>
                    <option value="banner">Banner</option>
                    <option value="setting">Setting</option>
                </select>
                <select value={filterAction} onChange={(e) => setFilterAction(e.target.value)} className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm dark:border-gray-700 dark:bg-gray-900">
                    <option value="">Semua Aksi</option>
                    <option value="created">Created</option>
                    <option value="updated">Updated</option>
                    <option value="deleted">Deleted</option>
                </select>
                <Button size="sm" onClick={applyFilters} disabled={isLoading}>Apply</Button>
                <Button size="sm" variant="outline" onClick={() => { setFilterModule(""); setFilterAction(""); fetchLogs(1, 20); }}>Reset</Button>
                <span className="text-sm text-gray-500 ml-auto">Total: {logs.length}</span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="border-b border-gray-100 dark:border-gray-800">
                            <TableRow>
                                <TableCell isHeader className="px-4 py-3 font-medium">Waktu</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">User</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">Modul</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">Aksi</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">Method</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">IP</TableCell>
                                <TableCell isHeader className="px-4 py-3 font-medium">Detail</TableCell>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading && logs.length === 0 ? (
                                <TableRow><TableCell className="px-4 py-12 text-center text-gray-500" colSpan={7}>Loading...</TableCell></TableRow>
                            ) : logs.length === 0 ? (
                                <TableRow><TableCell className="px-4 py-12 text-center text-gray-500" colSpan={7}>Belum ada data audit log</TableCell></TableRow>
                            ) : (
                                logs.map((log) => (
                                    <TableRow key={log.uuid} className="border-b border-gray-100 dark:border-gray-800">
                                        <TableCell className="px-4 py-3 text-sm">{new Date(log.created_at).toLocaleString("id-ID")}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm">{log.user?.name || "-"}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm capitalize">{log.module}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm">{actionBadge(log.action)}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm">{methodBadge(log.method)}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm font-mono text-xs">{log.ip_address}</TableCell>
                                        <TableCell className="px-4 py-3 text-sm">
                                            <button onClick={() => setSelected(selected?.uuid === log.uuid ? null : log)} className="text-brand-500 hover:underline text-xs">
                                                {selected?.uuid === log.uuid ? "Hide" : "View"}
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {selected && (
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                    <h3 className="font-semibold mb-3">Detail Perubahan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {selected.old_values && (
                            <div>
                                <h4 className="text-red-500 font-medium mb-2">Old Values</h4>
                                <pre className="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg text-xs overflow-auto max-h-60">{JSON.stringify(selected.old_values, null, 2)}</pre>
                            </div>
                        )}
                        {selected.new_values && (
                            <div>
                                <h4 className="text-green-500 font-medium mb-2">New Values</h4>
                                <pre className="bg-green-50 dark:bg-green-900/10 p-3 rounded-lg text-xs overflow-auto max-h-60">{JSON.stringify(selected.new_values, null, 2)}</pre>
                            </div>
                        )}
                    </div>
                    <div className="mt-3 text-xs text-gray-500">
                        <p>URL: {selected.url}</p>
                        <p>User Agent: {selected.user_agent}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
