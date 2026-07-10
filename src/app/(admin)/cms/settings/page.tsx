import SettingsTable from "@/components/tables/SettingsTableGeneric";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Settings</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Kelola konfigurasi aplikasi</p>
            </div>
            <SettingsTable />
        </div>
    );
}
