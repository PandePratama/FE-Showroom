"use client";

import { useState, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import BranchHero from "@/components/branch/BranchHero";
import BranchProducts from "@/components/branch/BranchProducts";
import BranchPromo from "@/components/branch/BranchPromo";
import BranchAbout from "@/components/branch/BranchAbout";
import BranchSales from "@/components/branch/BranchSales";
import BranchGallery from "@/components/branch/BranchGallery";
import BranchTestimonials from "@/components/branch/BranchTestimonials";
import BranchMap from "@/components/branch/BranchMap";
import BranchFAQ from "@/components/branch/BranchFAQ";
import BranchCTA from "@/components/branch/BranchCTA";
import type { BranchDetail } from "@/components/landing/types";
import { mapProductToCar } from "@/lib/map-product";
import { apiClient } from "@/lib/api";

const PLACEHOLDER = "/images/car/placeholder.jpg";

function toSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function matchBranch(slug: string, data: any[]): any | undefined {
  return data.find(
    (b: any) =>
      b.code?.toLowerCase() === slug ||
      b.slug === slug ||
      b.code === slug ||
      toSlug(b.city || "") === slug ||
      toSlug(b.name || "") === slug
  );
}

function BranchSkeleton() {
  return (
    <main className="bg-gray-50 min-h-screen pt-20">
      <div className="animate-pulse space-y-6 p-8 max-w-7xl mx-auto">
        <div className="h-64 bg-gray-200 rounded-2xl" />
        <div className="h-8 bg-gray-200 rounded w-1/3" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-48 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    </main>
  );
}

export default function BranchPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [branch, setBranch] = useState<BranchDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let mounted = true;

    async function fetchData() {
      try {
        setIsLoading(true);

        const body = await apiClient.get<any[]>("/branches?per_page=50");
        if (!mounted || !body.success) return;

        const data = body.data || [];
        const found = matchBranch(slug, data);
        if (!found) {
          if (mounted) notFound();
          return;
        }

        let cars: any[] = [];
        try {
          const productBody = await apiClient.get<any[]>(`/products?publish_status=published&branch_id=${found.id}&per_page=50`);
          if (productBody.success && productBody.data) {
            cars = productBody.data.map(mapProductToCar);
          }
        } catch {}

        const branchDetail: BranchDetail = {
          id: found.id,
          slug: found.code?.toLowerCase() || slug,
          name: found.name || "ShowroomKu",
          address: found.address || `${found.city || ""}, ${found.province || ""}`,
          phone: found.phone || "-",
          whatsapp: found.phone?.replace(/[^0-9]/g, "") || "6281234567890",
          email: found.email || undefined,
          image: found.image_url || PLACEHOLDER,
          map_url: found.google_maps || undefined,
          open_hours: "08:00",
          close_hours: "20:00",
          car_count: cars.length,
          headline: `Mobil Bekas Berkualitas di ${found.city || slug}`,
          subheadline: `Kunjungi ${found.name} dan temukan mobil impian Anda.`,
          banner: found.image_url || PLACEHOLDER,
          established_year: 2015,
          total_sold: 0,
          total_customers: 0,
          description: `Cabang ${found.name} melayani penjualan mobil bekas berkualitas.`,
          history: "",
          facilities: [],
          images: [],
          latitude: found.latitude,
          longitude: found.longitude,
          faqs: [],
          sales: [],
          testimonials: [],
          cars,
          promos: [],
        };

        if (mounted) setBranch(branchDetail);
      } catch {
        if (mounted) notFound();
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    fetchData();
    return () => { mounted = false; };
  }, [slug]);

  if (isLoading) return <BranchSkeleton />;
  if (!branch) return null;

  return (
    <>
      <Header />
      <main>
        <BranchHero branch={branch} />
        <BranchProducts branch={branch} />
        <BranchPromo branch={branch} />
        <BranchAbout branch={branch} />
        <BranchSales branch={branch} />
        <BranchGallery branch={branch} />
        <BranchTestimonials branch={branch} />
        <BranchMap branch={branch} />
        <BranchFAQ branch={branch} />
        <BranchCTA branch={branch} />
      </main>
      <Footer />
    </>
  );
}
