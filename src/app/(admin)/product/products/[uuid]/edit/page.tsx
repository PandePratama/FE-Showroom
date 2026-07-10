"use client";

import { useParams } from "next/navigation";
import ProductForm from "@/components/forms/ProductFormComponent";

export default function EditProductPage() {
    const params = useParams();
    const productUuid = params?.uuid as string;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Product</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Update product information</p>
            </div>
            <ProductForm mode="edit" productUuid={productUuid} />
        </div>
    );
}
