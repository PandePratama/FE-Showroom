"use client";

import CarModelForm from "@/components/forms/CarModelFormComponent";

export default function CreateCarModelPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Add Car Model</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Create new car model</p>
            </div>
            <CarModelForm mode="create" />
        </div>
    );
}
