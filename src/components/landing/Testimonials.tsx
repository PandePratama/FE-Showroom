"use client";

import SectionHeader from "./SectionHeader";
import { Testimonial } from "./types";

const testimonials: Testimonial[] = [
  {
    id: 1, name: "Ahmad Rizki", rating: 5,
    comment: "Pengalaman beli mobil bekas paling menyenangkan! Mobil yang saya beli kondisinya sangat terawat, sesuai dengan deskripsi. Proses cepat, sales ramah dan jujur. Recommended banget!",
    car_model: "Toyota Fortuner 2022",
  },
  {
    id: 2, name: "Sari Dewi", rating: 5,
    comment: "Awalnya ragu beli mobil bekas, tapi setelah lihat langsung kondisinya di ShowroomKu, langsung jatuh hati. Inspeksinya detail, garansi mesin 3 bulan bikin tenang.",
    car_model: "Honda CR-V 2023",
  },
  {
    id: 3, name: "Budi Santoso", rating: 4,
    comment: "Pelayanan ramah dan profesional. Saya dibantu dari awal sampai akhir, termasuk urusan kredit dan dokumen. Proses 3 jam jadi, amazing!",
    car_model: "BMW X5 2021",
  },
  {
    id: 4, name: "Dian Permata", rating: 5,
    comment: "Showroomnya bersih, mewah, dan nyaman. Pilihan mobilnya banyak, harganya juga kompetitif. Salesnya menjelaskan dengan detail tanpa merasa dipaksa.",
    car_model: "Mercedes C200 2022",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Apa Kata Customer"
          subtitle="Pengalaman nyata dari customer yang telah membeli mobil di ShowroomKu"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <StarRating rating={item.rating} />
              <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                &ldquo;{item.comment}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-gray-200">
                <p className="font-semibold text-navy-900 text-sm">{item.name}</p>
                {item.car_model && (
                  <p className="text-xs text-gray-500 mt-0.5">{item.car_model}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
