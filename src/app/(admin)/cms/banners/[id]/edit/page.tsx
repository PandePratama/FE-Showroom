"use client";

import { useParams } from "next/navigation";
import BannerForm from "@/components/forms/BannerFormComponent";

export default function EditBannerPage() {
    const params = useParams();
    const bannerId = params?.id as string;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Banner</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Update banner information</p>
            </div>
            <BannerForm mode="edit" bannerId={bannerId} />
        </div>
    );
}
