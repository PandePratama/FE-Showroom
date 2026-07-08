"use client";

import { useParams } from "next/navigation";
import BranchForm from "@/components/forms/BranchFormComponent";

export default function EditBranchPage() {
    const params = useParams();
    const branchId = params?.id ? parseInt(params.id as string) : null;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                    Edit Branch
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Update branch information
                </p>
            </div>
            <BranchForm mode="edit" branchId={branchId || undefined} />
        </div>
    );
}
