import AuditLogTable from "@/components/tables/AuditLogTableGeneric";

export default function AuditLogPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Audit Logs</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Monitor aktivitas pengguna dalam sistem</p>
            </div>
            <AuditLogTable />
        </div>
    );
}
