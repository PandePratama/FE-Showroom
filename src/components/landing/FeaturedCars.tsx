"use client";

import { useState, useEffect } from "react";
import { Car } from "./types";
import CarCard from "./CarCard";
import SectionHeader from "./SectionHeader";
import Button from "./Button";
import { apiClient } from "@/lib/api";
import { mapProductToCar } from "@/lib/map-product";

export default function FeaturedCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function fetch() {
      try {
        setIsLoading(true);
        const res = await apiClient.get<any[]>("/products?publish_status=published&per_page=8&sort_by=created_at&sort_order=desc");
        if (!mounted) return;
        if (res.success && res.data) setCars(res.data.map(mapProductToCar));
      } catch {
        /* silent */
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    fetch();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Mobil Pilihan"
          subtitle="Koleksi mobil pilihan dengan kualitas terbaik yang siap menjadi teman perjalanan Anda"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <CarCardSkeleton key={i} />)
            : cars.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
        <div className="mt-10 text-center">
          <Button href="/mobil" variant="outline" size="lg">
            Lihat Semua Mobil
          </Button>
        </div>
      </div>
    </section>
  );
}

function CarCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-8 bg-gray-200 rounded w-2/3" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded" />
        </div>
        <div className="flex gap-2 pt-2">
          <div className="h-11 bg-gray-200 rounded-xl flex-1" />
          <div className="h-11 w-11 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
