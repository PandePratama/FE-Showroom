import CarModelTable from "@/components/tables/CarModelTableGeneric";

export default function CarModelPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Car Model Management</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Kelola data model mobil</p>
            </div>
            <CarModelTable />
        </div>
    );
}
