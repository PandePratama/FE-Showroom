"use client";

import { useState } from "react";

export default function SearchBar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="relative z-20 -mt-10 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/60 border border-gray-100 p-6 lg:p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Merk</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua Merk</option>
                <option value="toyota">Toyota</option>
                <option value="honda">Honda</option>
                <option value="bmw">BMW</option>
                <option value="mercedes">Mercedes-Benz</option>
                <option value="daihatsu">Daihatsu</option>
                <option value="mitsubishi">Mitsubishi</option>
                <option value="suzuki">Suzuki</option>
                <option value="nissan">Nissan</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Model</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua Model</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Tahun</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua Tahun</option>
                {Array.from({ length: 15 }, (_, i) => 2025 - i).map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Harga Max</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua Harga</option>
                <option value="100">Rp 100 Juta</option>
                <option value="200">Rp 200 Juta</option>
                <option value="300">Rp 300 Juta</option>
                <option value="500">Rp 500 Juta</option>
                <option value="1000">Rp 1 Miliar</option>
                <option value="2000">Rp 2 Miliar</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Transmisi</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua</option>
                <option value="manual">Manual</option>
                <option value="automatic">Automatic</option>
                <option value="cvt">CVT</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Cabang</label>
              <select className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-navy-900 focus:ring-1 focus:ring-navy-900 outline-none transition-colors">
                <option value="">Semua Cabang</option>
              </select>
            </div>

            <div className="lg:col-span-1 flex items-end">
              <button className="w-full flex items-center justify-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3 rounded-xl hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/20">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Cari
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
