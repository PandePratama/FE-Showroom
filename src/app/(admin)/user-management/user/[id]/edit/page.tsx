"use client";

import { useParams } from "next/navigation";
import UserForm from "@/components/forms/UserFormComponent";

export default function EditUserPage() {
    const params = useParams();
    const userId = params?.id ? parseInt(params.id as string) : null;

    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Edit User
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Update user information
                </p>
            </div>

            <UserForm mode="edit" userId={userId || undefined} />
        </div>
    );
}
