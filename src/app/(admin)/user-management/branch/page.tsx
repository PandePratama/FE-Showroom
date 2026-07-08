import BranchTable from "@/components/tables/BranchTableGeneric";

export default function BranchPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    Branch Management
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kelola data cabang dari database
                </p>
            </div>
            <BranchTable />
        </div>
    );
}
