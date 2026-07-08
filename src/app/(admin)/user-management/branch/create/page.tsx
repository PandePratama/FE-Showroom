"use client";

import BranchForm from "@/components/forms/BranchFormComponent";

export default function CreateBranchPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Add Branch
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Create new branch management
                </p>
            </div>
            <BranchForm mode="create" />
        </div>
    );
}
