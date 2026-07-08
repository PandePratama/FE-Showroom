"use client";

import RoleForm from "@/components/forms/RoleFormComponent";

export default function CreateRolePage() {
    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Add Role
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Create new role management
                </p>
            </div>

            <RoleForm mode="create" />
        </div>
    );
}