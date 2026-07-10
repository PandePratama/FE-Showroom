"use client";

import BannerForm from "@/components/forms/BannerFormComponent";

export default function CreateBannerPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Add Banner</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Create new banner</p>
            </div>
            <BannerForm mode="create" />
        </div>
    );
}
