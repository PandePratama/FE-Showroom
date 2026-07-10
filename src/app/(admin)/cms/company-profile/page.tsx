"use client";

import CompanyProfileForm from "@/components/forms/CompanyProfileFormComponent";

export default function CompanyProfilePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Company Profile</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Kelola profil perusahaan</p>
            </div>
            <CompanyProfileForm />
        </div>
    );
}
