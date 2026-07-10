"use client";

import BrandForm from "@/components/forms/BrandFormComponent";

export default function CreateBrandPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Add Brand</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Create new brand</p>
            </div>
            <BrandForm mode="create" />
        </div>
    );
}
