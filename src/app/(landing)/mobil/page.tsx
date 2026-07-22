"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import CarCard from "@/components/landing/CarCard";
import Button from "@/components/landing/Button";
import { Car } from "@/components/landing/types";
import { apiClient } from "@/lib/api";
import { mapProductToCar } from "@/lib/map-product";

export default function MobilPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [brand, setBrand] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuel, setFuel] = useState("");
  const [year, setYear] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("terbaru");

  const fetchCars = useCallback(async (p: number) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({ per_page: "12", page: String(p), publish_status: "published" });
      if (brand) params.set("brand_id", brand);
      if (transmission) params.set("transmission", transmission.toLowerCase());
      if (fuel) params.set("fuel_type", fuel === "Bensin" ? "petrol" : fuel.toLowerCase());
      if (year) params.set("year", year);
      if (minPrice) params.set("price_min", String(Number(minPrice) * 1000000));
      if (maxPrice) params.set("price_max", String(Number(maxPrice) * 1000000));
      if (sort === "termurah") { params.set("sort_by", "price"); params.set("sort_order", "asc"); }
      else if (sort === "termahal") { params.set("sort_by", "price"); params.set("sort_order", "desc"); }
      else if (sort === "tahun-terbaru") { params.set("sort_by", "year"); params.set("sort_order", "desc"); }
      else { params.set("sort_by", "created_at"); params.set("sort_order", "desc"); }

      const res = await apiClient.get<any[]>(`/products?${params.toString()}`);
      if (res.success && res.data) {
        setCars(res.data.map(mapProductToCar));
        setTotal(res.meta?.total || res.data.length);
        setLastPage(res.meta?.last_page || 1);
        setPage(p);
      }
    } catch {
      /* silent */
    } finally {
      setIsLoading(false);
    }
  }, [brand, transmission, fuel, year, minPrice, maxPrice, sort]);

  useEffect(() => { fetchCars(1); }, [fetchCars]);

  const brands = [...new Set(cars.map((c) => c.brand))].sort();

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen pt-20">
        <div className="bg-navy-900 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-white">Koleksi Mobil</h1>
            <p className="mt-2 text-white/70">Temukan mobil impian Anda dari ribuan pilihan tersedia</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl p-4 lg:p-6 border border-gray-100 shadow-sm mb-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
              <select value={brand} onChange={(e) => setBrand(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Semua Merk</option>
                {brands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={transmission} onChange={(e) => setTransmission(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Transmisi</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
                <option value="CVT">CVT</option>
              </select>
              <select value={fuel} onChange={(e) => setFuel(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Bahan Bakar</option>
                <option value="Bensin">Bensin</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
              <select value={year} onChange={(e) => setYear(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Tahun</option>
                {Array.from({ length: 15 }, (_, i) => 2025 - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <select value={minPrice} onChange={(e) => setMinPrice(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Harga Min</option>
                <option value="100">Rp 100 Juta</option>
                <option value="200">Rp 200 Juta</option>
                <option value="300">Rp 300 Juta</option>
                <option value="500">Rp 500 Juta</option>
                <option value="1000">Rp 1 Miliar</option>
              </select>
              <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="">Harga Max</option>
                <option value="200">Rp 200 Juta</option>
                <option value="300">Rp 300 Juta</option>
                <option value="500">Rp 500 Juta</option>
                <option value="1000">Rp 1 Miliar</option>
                <option value="2000">Rp 2 Miliar</option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
                <option value="terbaru">Terbaru</option>
                <option value="termurah">Termurah</option>
                <option value="termahal">Termahal</option>
                <option value="tahun-terbaru">Tahun Terbaru</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              {isLoading ? "Memuat..." : `Menampilkan ${total} mobil`}
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <CarCardSkeleton key={i} />)}
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-700">Mobil tidak ditemukan</h3>
              <p className="text-gray-500 mt-1">Coba ubah filter pencarian Anda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cars.map((car) => <CarCard key={car.id} car={car} />)}
            </div>
          )}

          {lastPage > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button onClick={() => fetchCars(page - 1)} disabled={page === 1 || isLoading}
                className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                Sebelumnya
              </button>
              {Array.from({ length: lastPage }).slice(0, 5).map((_, i) => (
                <button key={i} onClick={() => fetchCars(i + 1)}
                  className={`w-10 h-10 text-sm font-semibold rounded-xl transition-colors ${page === i + 1 ? "bg-navy-900 text-white" : "border border-gray-200 hover:bg-gray-50"}`}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => fetchCars(page + 1)} disabled={page === lastPage || isLoading}
                className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                Selanjutnya
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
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
