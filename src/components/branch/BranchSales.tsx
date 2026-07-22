"use client";

import { BranchDetail } from "@/components/landing/types";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchSales({ branch }: { branch: BranchDetail }) {
  if (branch.sales.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-gray-50" id="sales">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={`Tim Sales ${branch.name.split(" ").pop()}`}
          subtitle="Tim profesional kami siap membantu Anda memilih mobil terbaik"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {branch.sales.map((sales) => (
            <div key={sales.id} className="bg-white rounded-2xl p-6 border border-gray-100 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-20 h-20 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-navy-900">
                  {sales.name.split(" ").map(s => s[0]).join("").substring(0, 2).toUpperCase()}
                </span>
              </div>
              <h3 className="font-bold text-navy-900">{sales.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{sales.position}</p>
              <a
                href={`https://wa.me/${sales.whatsapp}?text=Halo ${sales.name}, saya ingin bertanya tentang mobil di ${branch.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 bg-green-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-600 transition-all w-full justify-center"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
                Hubungi {sales.name.split(" ")[0]}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
