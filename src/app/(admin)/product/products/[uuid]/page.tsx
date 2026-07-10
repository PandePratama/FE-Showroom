"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/button/Button";
import Badge from "@/components/ui/badge/Badge";
import ComponentCard from "@/components/common/ComponentCard";
import { useProducts, ProductData } from "@/hooks/useProducts";

function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
}

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const uuid = params?.uuid as string;
    const { getProductById, uploadImage, deleteImage, setPrimaryImage } = useProducts();

    const [product, setProduct] = useState<ProductData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!uuid) return;
        setIsLoading(true);
        getProductById(uuid).then((data) => {
            if (data) setProduct(data);
            else setError("Product not found");
        }).catch((err) => {
            setError(err instanceof Error ? err.message : "Failed to load product");
        }).finally(() => setIsLoading(false));
    }, [uuid, getProductById]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0 || !product) return;
        const existingCount = product.images?.length ?? 0;
        try {
            for (let i = 0; i < files.length; i++) {
                await uploadImage(product.uuid, files[i], existingCount === 0 && i === 0);
            }
            const updated = await getProductById(product.uuid);
            if (updated) setProduct(updated);
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to upload image");
        }
    };

    const handleSetPrimary = async (imageUuid: string) => {
        try {
            await setPrimaryImage(imageUuid);
            const updated = await getProductById(product!.uuid);
            if (updated) setProduct(updated);
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to set primary image");
        }
    };

    const handleDeleteImage = async (imageUuid: string) => {
        if (!confirm("Hapus gambar ini?")) return;
        if (!product) return;
        try {
            await deleteImage(product.uuid, imageUuid);
            const updated = await getProductById(product.uuid);
            if (updated) setProduct(updated);
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to delete image");
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-gray-500">Loading product...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="space-y-6">
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error || "Product not found"}</div>
                <Button variant="outline" onClick={() => router.push("/product/products")}>Back to Products</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">{product.title}</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">SKU: {product.sku} | Slug: {product.slug}</p>
                </div>
                <div className="flex gap-2">
                    <Link href={`/product/products/${product.uuid}/edit`}>
                        <Button size="sm">Edit Product</Button>
                    </Link>
                    <Button variant="outline" size="sm" onClick={() => router.push("/product/products")}>Back</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <ComponentCard title="Product Images" className="lg:col-span-1">
                    <div className="space-y-4">
                        <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 hover:border-brand-500 dark:border-gray-700">
                            <span className="text-sm text-gray-500">+ Upload Images</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={handleUpload} />
                        </label>

                        {product.images && product.images.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
                                {product.images.map((img) => (
                                    <div key={img.uuid} className={`relative rounded-lg overflow-hidden border-2 ${img.is_primary ? "border-brand-500" : "border-gray-200 dark:border-gray-700"}`}>
                                        <Image src={img.image_url} alt="Product" width={200} height={150} className="w-full h-32 object-cover" />
                                        <div className="absolute top-1 right-1 flex gap-1">
                                            {!img.is_primary && (
                                                <button onClick={() => handleSetPrimary(img.uuid)} className="bg-white/80 rounded p-1 text-xs hover:bg-white" title="Set as primary">★</button>
                                            )}
                                            <button onClick={() => handleDeleteImage(img.uuid)} className="bg-white/80 rounded p-1 text-xs text-red-600 hover:bg-white" title="Delete">✕</button>
                                        </div>
                                        {img.is_primary && <span className="absolute bottom-1 left-1 bg-brand-500 text-white text-xs px-1 rounded">Primary</span>}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-gray-400 text-sm py-8">No images yet</p>
                        )}
                    </div>
                </ComponentCard>

                <div className="lg:col-span-2 space-y-6">
                    <ComponentCard title="Basic Information">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><span className="text-gray-500">Brand:</span> <span className="font-medium">{product.brand?.name || "-"}</span></div>
                            <div><span className="text-gray-500">Model:</span> <span className="font-medium">{product.car_model?.name || "-"}</span></div>
                            <div><span className="text-gray-500">Cabang:</span> <span className="font-medium">{product.branch?.name || "-"}</span></div>
                            <div><span className="text-gray-500">Tahun:</span> <span className="font-medium">{product.year}</span></div>
                            <div><span className="text-gray-500">Warna:</span> <span className="font-medium">{product.color}</span></div>
                            <div><span className="text-gray-500">Transmisi:</span> <span className="font-medium capitalize">{product.transmission || "-"}</span></div>
                            <div><span className="text-gray-500">Bahan Bakar:</span> <span className="font-medium capitalize">{product.fuel_type || "-"}</span></div>
                            <div><span className="text-gray-500">Mesin:</span> <span className="font-medium">{product.engine || "-"}</span></div>
                            <div><span className="text-gray-500">Kapasitas Mesin:</span> <span className="font-medium">{product.engine_capacity ? `${product.engine_capacity} cc` : "-"}</span></div>
                            <div><span className="text-gray-500">Kilometer:</span> <span className="font-medium">{product.mileage ? `${product.mileage.toLocaleString()} km` : "-"}</span></div>
                            <div><span className="text-gray-500">Harga:</span> <span className="font-medium">{formatPrice(product.price)}</span></div>
                            <div>
                                <span className="text-gray-500">Status:</span>{" "}
                                <Badge color={product.publish_status === "published" ? "success" : product.publish_status === "draft" ? "warning" : "error"}>
                                    {product.publish_status}
                                </Badge>
                            </div>
                            <div><span className="text-gray-500">Featured:</span> <span className="font-medium">{product.featured ? "Yes" : "No"}</span></div>
                        </div>
                    </ComponentCard>

                    {product.description && (
                        <ComponentCard title="Description">
                            <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{product.description}</p>
                        </ComponentCard>
                    )}

                    <ComponentCard title="SEO Information">
                        <div className="grid grid-cols-1 gap-3 text-sm">
                            <div><span className="text-gray-500">SEO Title:</span> <span className="font-medium">{product.seo_title || "-"}</span></div>
                            <div><span className="text-gray-500">SEO Description:</span> <span className="font-medium">{product.seo_description || "-"}</span></div>
                        </div>
                    </ComponentCard>

                    <ComponentCard title="Audit Information">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div><span className="text-gray-500">Created by:</span> <span className="font-medium">{product.created_by?.name || "-"}</span></div>
                            <div><span className="text-gray-500">Updated by:</span> <span className="font-medium">{product.updated_by?.name || "-"}</span></div>
                            <div><span className="text-gray-500">Created at:</span> <span className="font-medium">{new Date(product.created_at).toLocaleString("id-ID")}</span></div>
                            <div><span className="text-gray-500">Updated at:</span> <span className="font-medium">{new Date(product.updated_at).toLocaleString("id-ID")}</span></div>
                        </div>
                    </ComponentCard>
                </div>
            </div>
        </div>
    );
}
