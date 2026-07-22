"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Car } from "./types";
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

interface CarCardProps {
  car: Car;
  variant?: "default" | "featured";
}

export default function CarCard({ car }: CarCardProps) {
  const [imgSrc, setImgSrc] = useState(car.thumbnail || "/images/car/placeholder.jpg");

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1">
      <Link href={`/mobil/${car.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <Image
            src={imgSrc}
            alt={`${car.brand} ${car.model} ${car.year}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgSrc("/images/car/placeholder.jpg")}
            unoptimized
          />
          {car.condition && (
            <span className="absolute top-3 left-3 bg-navy-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
              {car.condition}
            </span>
          )}
          {car.is_promoted && (
            <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
              Promo
            </span>
          )}
          {car.original_price && (
            <span className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
              Hemat {Math.round((1 - car.price / car.original_price) * 100)}%
            </span>
          )}
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/mobil/${car.slug}`}>
          <h3 className="font-bold text-lg text-navy-900 group-hover:text-orange-500 transition-colors">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">{car.year}</p>
        </Link>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-navy-900">
            {formatPrice(car.price)}
          </span>
          {car.original_price && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(car.original_price)}
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {car.transmission}
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            {formatMileage(car.mileage)}
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {car.location}
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            {car.fuel}
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Link
            href={`/mobil/${car.slug}`}
            className="flex-1 text-center text-sm font-semibold text-navy-900 border-2 border-navy-900 rounded-xl py-2.5 hover:bg-navy-900 hover:text-white transition-all"
          >
            Detail
          </Link>
          <a
            href={`https://wa.me/${car.whatsapp || "6281234567890"}?text=Halo, saya tertarik dengan ${car.brand} ${car.model} (${car.year})`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-11 h-11 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
