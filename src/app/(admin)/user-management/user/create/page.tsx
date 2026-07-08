"use client";

import UserForm from "@/components/forms/UserFormComponent";

export default function AddUserPage() {
    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Add User
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Create new user management
                </p>
            </div>

            <UserForm mode="create" />
        </div>
    );
}