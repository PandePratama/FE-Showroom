import UserTable from "@/components/tables/UserTableGeneric";

export default function UserPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    User Management
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kelola data user dari database
                </p>
            </div>

            <UserTable />
        </div>
    );
}