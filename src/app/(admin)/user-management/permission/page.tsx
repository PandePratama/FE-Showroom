import PermissionTable from "@/components/tables/PermissionTableGeneric";

export default function PermissionPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    Permission Management
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kelola data permission dari database
                </p>
            </div>

            <PermissionTable />
        </div>
    );
}