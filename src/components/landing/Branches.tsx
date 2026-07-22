"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Branch } from "./types";
import SectionHeader from "./SectionHeader";
import Button from "./Button";
import { apiClient } from "@/lib/api";

const PLACEHOLDER = "/images/car/placeholder.jpg";

function toSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function mapApiBranch(data: any): Branch {
  const name = data.name || "ShowroomKu";
  const slug = data.slug || toSlug(data.city || name) || data.code?.toLowerCase() || `cabang-${data.id}`;
  const phone = data.phone || "";
  const rawImage = data.image_url || data.image || "";
  return {
    id: data.id,
    name,
    address: data.address || `${data.city || ""}, ${data.province || ""}`,
    phone: phone || "-",
    whatsapp: phone.replace(/[^0-9]/g, "") || "6281234567890",
    email: data.email || undefined,
    image: rawImage || PLACEHOLDER,
    map_url: data.google_maps || data.map_url || undefined,
    open_hours: "08:00",
    close_hours: "20:00",
    car_count: data.car_count || 0,
    slug,
  };
}

function BranchImage({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className="w-full h-full bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center">
      <span className="text-navy-300 text-3xl font-bold">{alt.charAt(0)}</span>
    </div>;
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      onError={() => {
        if (imgSrc !== PLACEHOLDER) setImgSrc(PLACEHOLDER);
        else setFailed(true);
      }}
      unoptimized
    />
  );
}

function BranchSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="aspect-[16/10] bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="flex gap-2 pt-2">
          <div className="h-10 bg-gray-200 rounded-xl flex-1" />
          <div className="h-10 w-10 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function Branches() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function fetchBranches() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await apiClient.get<any[]>("/branches?per_page=50");
        if (!mounted) return;
        if (response.success && response.data) {
          setBranches(response.data.filter((b: any) => b.is_active !== false).map(mapApiBranch));
        }
      } catch {
        if (!mounted) return;
        setError("Gagal memuat data cabang");
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    fetchBranches();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Cabang Kami"
          subtitle="Kunjungi cabang terdekat dan temukan mobil impian Anda"
        />

        {error && (
          <div className="mb-8 rounded-xl bg-red-50 border border-red-200 p-4 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <BranchSkeleton key={i} />)
              : branches.map((branch) => (
                <Link
                  key={branch.id}
                  href={`/cabang/${branch.slug}`}
                  className="block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group"
                >
                  <div className="relative aspect-[16/10] bg-gray-100">
                    <BranchImage src={branch.image} alt={branch.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-white text-sm font-semibold bg-navy-900/80 px-3 py-1 rounded-lg backdrop-blur-sm">
                        {branch.car_count > 0 ? `${branch.car_count} Mobil Tersedia` : "Kunjungi Cabang"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors">{branch.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <svg className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{branch.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{branch.open_hours} - {branch.close_hours}</span>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <span className="flex-1 text-center text-sm font-semibold text-navy-900 border-2 border-navy-900 rounded-xl py-2.5 group-hover:bg-navy-900 group-hover:text-white transition-all">
                        Lihat Cabang
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(`https://wa.me/${branch.whatsapp}`, "_blank", "noopener");
                        }}
                        className="flex items-center justify-center w-10 h-10 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all shrink-0"
                        aria-label={`Hubungi ${branch.name} via WhatsApp`}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
        </div>

        {!isLoading && branches.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-gray-500">Belum ada cabang tersedia</p>
          </div>
        )}

        {!isLoading && branches.length > 0 && (
          <div className="mt-10 text-center">
            <Button href="/cabang" variant="outline" size="lg">
              Lihat Semua Cabang
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
