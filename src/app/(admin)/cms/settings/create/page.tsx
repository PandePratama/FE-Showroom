"use client";

import SettingForm from "@/components/forms/SettingFormComponent";

export default function CreateSettingPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Add Setting</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Create new setting</p>
            </div>
            <SettingForm mode="create" />
        </div>
    );
}
