"use client";

import PermissionForm from "@/components/forms/PermissionFormComponent";

export default function CreatePermissionPage() {
    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Add Permission
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Create new permission management
                </p>
            </div>

            <PermissionForm mode="create" />
        </div>
    );
}
