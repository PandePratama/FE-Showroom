"use client";

import { BranchDetail } from "@/components/landing/types";
import Button from "@/components/landing/Button";

export default function BranchPromo({ branch }: { branch: BranchDetail }) {
  const activePromos = branch.promos.filter(p => p.is_active);
  if (activePromos.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activePromos.map((promo) => (
          <div key={promo.id} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-500/20 to-transparent" />
            <div className="relative px-8 py-12 lg:px-16 lg:py-20">
              <div className="max-w-2xl">
                <span className="inline-block bg-orange-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                  Promo Spesial {branch.name.split(" ").pop()}
                </span>
                <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
                  {promo.discount && (
                    <span className="text-orange-400">Diskon {promo.discount} </span>
                  )}
                  {promo.title}
                </h2>
                <p className="mt-4 text-lg text-white/70">
                  {promo.description}
                </p>
                {promo.valid_until && (
                  <p className="mt-3 text-sm text-orange-300 font-medium">
                    Berlaku hingga: {new Date(promo.valid_until).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    href={`https://wa.me/${branch.whatsapp}?text=Halo, saya tertarik dengan promo ${encodeURIComponent(promo.title)} di ${encodeURIComponent(branch.name)}`}
                    variant="orange"
                    size="lg"
                  >
                    Klaim Promo Sekarang
                  </Button>
                  <Button href={`/mobil?cabang=${branch.slug}`} variant="secondary" size="lg">
                    Lihat Mobil
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
