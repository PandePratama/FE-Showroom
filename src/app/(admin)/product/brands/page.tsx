import BrandTable from "@/components/tables/BrandTableGeneric";

export default function BrandPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Brand Management</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Kelola data merek mobil</p>
            </div>
            <BrandTable />
        </div>
    );
}
