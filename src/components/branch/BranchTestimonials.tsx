"use client";

import { BranchDetail } from "@/components/landing/types";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchTestimonials({ branch }: { branch: BranchDetail }) {
  if (branch.testimonials.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-gray-50" id="testimoni">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={`Testimoni Pelanggan ${branch.name.split(" ").pop()}`}
          subtitle="Pengalaman nyata dari pelanggan kami di cabang ini"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols={branch.testimonials.length >= 3 ? 3 : 2} gap-6">
          {branch.testimonials.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < item.rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">&ldquo;{item.comment}&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-gray-100">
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
