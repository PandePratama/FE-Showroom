"use client";

import { useState, useMemo } from "react";
import { BranchDetail } from "@/components/landing/types";
import CarCard from "@/components/landing/CarCard";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchProducts({ branch }: { branch: BranchDetail }) {
  const [brandFilter, setBrandFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [sortBy, setSortBy] = useState("terbaru");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    let result = [...branch.cars];
    if (brandFilter) result = result.filter(c => c.brand === brandFilter);
    if (transmissionFilter) result = result.filter(c => c.transmission === transmissionFilter);
    if (fuelFilter) result = result.filter(c => c.fuel === fuelFilter);
    if (yearFilter) result = result.filter(c => String(c.year) === yearFilter);

    switch (sortBy) {
      case "termurah": result.sort((a, b) => a.price - b.price); break;
      case "termahal": result.sort((a, b) => b.price - a.price); break;
      case "tahun-terbaru": result.sort((a, b) => b.year - a.year); break;
      case "tahun-terlama": result.sort((a, b) => a.year - b.year); break;
      default: result.sort((a, b) => b.id - a.id); break;
    }
    return result;
  }, [branch.cars, brandFilter, transmissionFilter, fuelFilter, yearFilter, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const brands = [...new Set(branch.cars.map(c => c.brand))].sort();

  return (
    <section className="py-16 lg:py-24 bg-gray-50" id="mobil">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={`Mobil di ${branch.name.split(" ").pop()}`}
          subtitle={`${branch.car_count} mobil tersedia di cabang ${branch.name.split(" ").pop()}`}
        />

        <div className="bg-white rounded-2xl p-4 lg:p-6 border border-gray-100 shadow-sm mb-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <select value={brandFilter} onChange={e => { setBrandFilter(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
              <option value="">Semua Merk</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={transmissionFilter} onChange={e => { setTransmissionFilter(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
              <option value="">Transmisi</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
              <option value="CVT">CVT</option>
            </select>
            <select value={fuelFilter} onChange={e => { setFuelFilter(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
              <option value="">Bahan Bakar</option>
              <option value="Bensin">Bensin</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
            </select>
            <select value={yearFilter} onChange={e => { setYearFilter(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
              <option value="">Tahun</option>
              {[...new Set(branch.cars.map(c => c.year))].sort().reverse().map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:border-navy-900 outline-none">
              <option value="terbaru">Terbaru</option>
              <option value="termurah">Termurah</option>
              <option value="termahal">Termahal</option>
              <option value="tahun-terbaru">Tahun Terbaru</option>
              <option value="tahun-terlama">Tahun Terlama</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Menampilkan <span className="font-semibold text-navy-900">{filtered.length}</span> mobil
          </p>
        </div>

        {paginated.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-700">Mobil tidak ditemukan</h3>
            <p className="text-gray-500 mt-1">Coba ubah filter pencarian</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map(car => <CarCard key={car.id} car={car} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              Sebelumnya
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 text-sm font-semibold rounded-xl transition-colors ${
                  page === i + 1
                    ? "bg-navy-900 text-white"
                    : "border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              Selanjutnya
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
