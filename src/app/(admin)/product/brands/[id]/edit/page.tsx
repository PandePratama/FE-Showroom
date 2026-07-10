"use client";

import { useParams } from "next/navigation";
import BrandForm from "@/components/forms/BrandFormComponent";

export default function EditBrandPage() {
    const params = useParams();
    const brandId = params?.id as string;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Brand</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Update brand information</p>
            </div>
            <BrandForm mode="edit" brandId={brandId} />
        </div>
    );
}
