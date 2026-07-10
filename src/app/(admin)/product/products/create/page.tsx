"use client";

import ProductForm from "@/components/forms/ProductFormComponent";

export default function CreateProductPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Add Product</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Create new product</p>
            </div>
            <ProductForm mode="create" />
        </div>
    );
}
