"use client";

import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Button from "@/components/landing/Button";
import CarCard from "@/components/landing/CarCard";
import SectionHeader from "@/components/landing/SectionHeader";
import { Car } from "@/components/landing/types";

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

function formatMileage(km: number) {
  return new Intl.NumberFormat("id-ID").format(km) + " km";
}

const carData: Record<string, Car> = {
  "toyota-fortuner-vrz-2022": {
    id: 1, brand: "Toyota", model: "Fortuner VRZ", year: 2022,
    price: 495000000, original_price: 620000000,
    transmission: "Automatic", fuel: "Diesel", mileage: 35000,
    location: "Jakarta Selatan", thumbnail: "/images/car/toyota-fortuner.jpg",
    images: [], condition: "Bekas", slug: "toyota-fortuner-vrz-2022",
    whatsapp: "6281234567890",
    description: "Toyota Fortuner VRZ 2022 dalam kondisi sangat terawat. Servis rutin di bengkel resmi Toyota. Pajak panjang. Body mulus, interior bersih seperti baru. Cocok untuk keluarga yang membutuhkan SUV tangguh dengan performa diesel yang irit dan bertenaga.",
    color: "Putih", engine_capacity: "2.400 cc",
  },
};

const similarCars: Car[] = [
  {
    id: 3, brand: "BMW", model: "X5 xDrive40i", year: 2021,
    price: 1250000000, original_price: 1800000000,
    transmission: "Automatic", fuel: "Bensin", mileage: 42000,
    location: "Jakarta Barat", thumbnail: "/images/car/bmw-x5.jpg",
    images: [], condition: "Bekas", slug: "bmw-x5-xdrive40i-2021",
    whatsapp: "6281234567890",
  },
  {
    id: 2, brand: "Honda", model: "CR-V Turbo", year: 2023,
    price: 535000000, transmission: "CVT", fuel: "Bensin", mileage: 18000,
    location: "Jakarta Pusat", thumbnail: "/images/car/honda-crv.jpg",
    images: [], condition: "Bekas", slug: "honda-crv-turbo-2023",
    whatsapp: "6281234567890",
  },
  {
    id: 4, brand: "Mercedes-Benz", model: "C 200 Avantgarde", year: 2022,
    price: 875000000, transmission: "Automatic", fuel: "Bensin", mileage: 25000,
    location: "Jakarta Selatan", thumbnail: "/images/car/mercedes-c200.jpg",
    images: [], condition: "Bekas", slug: "mercedes-c200-avantgarde-2022",
    whatsapp: "6281234567890",
  },
];

export default function CarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const car = carData[slug];

  if (!car) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-navy-900">Mobil tidak ditemukan</h1>
            <Link href="/mobil" className="mt-4 inline-block text-orange-500 font-semibold hover:underline">
              Kembali ke daftar mobil
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-navy-900">Beranda</Link>
            <span>/</span>
            <Link href="/mobil" className="hover:text-navy-900">Mobil</Link>
            <span>/</span>
            <span className="text-navy-900 font-medium">{car.brand} {car.model}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-200 mb-4">
                <Image
                  src={car.thumbnail}
                  alt={`${car.brand} ${car.model} ${car.year}`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-[4/3] rounded-xl bg-gray-200 overflow-hidden cursor-pointer hover:ring-2 ring-navy-900 transition-all">
                    <div className="w-full h-full bg-gray-100" />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 sticky top-24">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-navy-900">
                      {car.brand} {car.model}
                    </h1>
                    <p className="text-gray-500 mt-1">{car.year}</p>
                  </div>
                  <span className="bg-navy-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
                    {car.condition}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-3xl lg:text-4xl font-bold text-navy-900">
                    {formatPrice(car.price)}
                  </span>
                  {car.original_price && (
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(car.original_price)}
                    </span>
                  )}
                </div>
                {car.original_price && (
                  <div className="mt-2 inline-flex items-center gap-1 bg-green-50 text-green-700 text-sm font-semibold px-3 py-1 rounded-lg">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Hemat {formatPrice(car.original_price - car.price)} ({Math.round((1 - car.price / car.original_price) * 100)}%)
                  </div>
                )}

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <SpecItem label="Transmisi" value={car.transmission} />
                  <SpecItem label="Bahan Bakar" value={car.fuel} />
                  <SpecItem label="Kilometer" value={formatMileage(car.mileage)} />
                  <SpecItem label="Warna" value={car.color || "N/A"} />
                  <SpecItem label="Mesin" value={car.engine_capacity || "N/A"} />
                  <SpecItem label="Lokasi" value={car.location} />
                </div>

                <div className="mt-8 space-y-3">
                  <Button
                    href={`https://wa.me/${car.whatsapp}?text=Halo, saya tertarik dengan ${car.brand} ${car.model} (${car.year})`}
                    variant="whatsapp"
                    size="lg"
                    fullWidth
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Hubungi Sales via WhatsApp
                  </Button>
                  <Button variant="outline" size="lg" fullWidth>
                    Jadwalkan Test Drive
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {car.description && (
            <div className="mt-8 bg-white rounded-2xl p-6 lg:p-8 border border-gray-100">
              <h2 className="text-xl font-bold text-navy-900 mb-4">Deskripsi</h2>
              <p className="text-gray-600 leading-relaxed">{car.description}</p>
            </div>
          )}

          <div className="mt-8 bg-white rounded-2xl p-6 lg:p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-navy-900 mb-4">Spesifikasi Lengkap</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SpecRow label="Merek" value={car.brand} />
              <SpecRow label="Model" value={car.model} />
              <SpecRow label="Tahun" value={String(car.year)} />
              <SpecRow label="Transmisi" value={car.transmission} />
              <SpecRow label="Bahan Bakar" value={car.fuel} />
              <SpecRow label="Kilometer" value={formatMileage(car.mileage)} />
              <SpecRow label="Warna" value={car.color || "N/A"} />
              <SpecRow label="Kapasitas Mesin" value={car.engine_capacity || "N/A"} />
              <SpecRow label="Lokasi" value={car.location} />
              <SpecRow label="Kondisi" value={car.condition} />
            </div>
          </div>

          <section className="mt-16">
            <SectionHeader
              title="Mobil Serupa"
              subtitle="Mobil lain yang mungkin Anda minati"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarCars.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-xs text-gray-500 font-semibold">{label}</p>
      <p className="mt-1 text-sm font-semibold text-navy-900">{value}</p>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-semibold text-navy-900">{value}</span>
    </div>
  );
}
