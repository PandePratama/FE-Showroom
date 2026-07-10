import BannerTable from "@/components/tables/BannerTableGeneric";

export default function BannerPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Banner Management</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Kelola banner slider homepage</p>
            </div>
            <BannerTable />
        </div>
    );
}
