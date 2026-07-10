"use client";

import { useParams } from "next/navigation";
import CarModelForm from "@/components/forms/CarModelFormComponent";

export default function EditCarModelPage() {
    const params = useParams();
    const carModelId = params?.id as string;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Car Model</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Update car model information</p>
            </div>
            <CarModelForm mode="edit" carModelId={carModelId} />
        </div>
    );
}
