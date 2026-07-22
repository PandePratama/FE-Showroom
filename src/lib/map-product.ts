import { Car } from "@/components/landing/types";

const TRANS_MAP: Record<string, Car["transmission"]> = {
  manual: "Manual", automatic: "Automatic", cvt: "CVT", dct: "DCT",
};

const FUEL_MAP: Record<string, Car["fuel"]> = {
  petrol: "Bensin", bensin: "Bensin", diesel: "Diesel", electric: "Electric", hybrid: "Hybrid", lpg: "LPG",
};

export function mapProductToCar(p: any): Car {
  const branchName = p.branch
    ? [p.branch.city, p.branch.name].filter(Boolean).join(" - ")
    : p.branch_id
      ? `Cabang ${p.branch_id}`
      : "Jakarta";

  return {
    id: typeof p.id === "number" ? p.id : Number(p.id) || 0,
    brand: p.brand?.name || p.brand_name || "",
    model: p.car_model?.name || p.model || p.title?.replace(/^[^\s]+\s/, "") || "",
    year: p.year || 0,
    price: p.price || 0,
    original_price: p.original_price || undefined,
    transmission: TRANS_MAP[(p.transmission || "").toLowerCase()] || "Automatic",
    fuel: FUEL_MAP[(p.fuel_type || p.fuel || "").toLowerCase()] || "Bensin",
    mileage: p.mileage || 0,
    location: branchName,
    branch_id: p.branch_id ? Number(p.branch_id) : undefined,
    images: [],
    thumbnail: p.primary_image?.image_url || p.thumbnail || "/images/car/placeholder.jpg",
    condition: "Bekas",
    color: p.color || undefined,
    engine_capacity: p.engine_capacity ? `${p.engine_capacity} cc` : undefined,
    description: p.description || undefined,
    is_featured: Boolean(p.featured),
    is_promoted: Boolean(p.is_promoted),
    whatsapp: p.branch?.phone?.replace(/[^0-9]/g, "") || undefined,
    slug: p.slug || `product-${p.id}`,
  };
}
