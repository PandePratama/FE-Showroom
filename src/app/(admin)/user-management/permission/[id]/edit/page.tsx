"use client";

import { useParams } from "next/navigation";
import PermissionForm from "@/components/forms/PermissionFormComponent";

export default function EditPermissionPage() {
    const params = useParams();
    const permissionId = params?.id ? parseInt(params.id as string) : null;

    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Edit Permission
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Update permission information
                </p>
            </div>

            <PermissionForm mode="edit" permissionId={permissionId || undefined} />
        </div>
    );
}
