"use client";

import { useParams } from "next/navigation";
import RoleForm from "@/components/forms/RoleFormComponent";

export default function EditRolePage() {
    const params = useParams();
    const roleId = params?.id ? parseInt(params.id as string) : null;

    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Edit Role
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Update role information
                </p>
            </div>

            <RoleForm mode="edit" roleId={roleId || undefined} />
        </div>
    );
}
