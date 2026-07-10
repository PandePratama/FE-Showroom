"use client";

import { useParams } from "next/navigation";
import SettingForm from "@/components/forms/SettingFormComponent";

export default function EditSettingPage() {
    const params = useParams();
    const settingId = params?.id as string;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Setting</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Update setting</p>
            </div>
            <SettingForm mode="edit" settingId={settingId} />
        </div>
    );
}
