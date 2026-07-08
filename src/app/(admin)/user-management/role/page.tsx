import RoleTable from "@/components/tables/RoleTableGeneric";

export default function RolePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    Role Management
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kelola data role dari database
                </p>
            </div>

            <RoleTable />
        </div>
    );
}