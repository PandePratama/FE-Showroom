"use client";

import { BranchDetail } from "@/components/landing/types";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchGallery({ branch }: { branch: BranchDetail }) {
  if (branch.images.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-white" id="galeri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={`Galeri ${branch.name.split(" ").pop()}`}
          subtitle="Lihat langsung suasana showroom kami"
        />
        <div className={`grid gap-4 ${branch.images.length >= 3 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
          {branch.images.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden bg-gray-100 ${
                i === 0 && branch.images.length >= 3 ? "lg:col-span-2 lg:row-span-2 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <div className="w-full h-full bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-12 h-12 text-navy-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm text-navy-400 font-medium">Foto {branch.name.split(" ").pop()} {i + 1}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {branch.video_url && (
          <div className="mt-8">
            <h3 className="text-lg font-bold text-navy-900 mb-4">Video Cabang</h3>
            <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100">
              <div className="w-full h-full bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-navy-300 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <p className="text-sm text-navy-400">Video Tour Cabang</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
