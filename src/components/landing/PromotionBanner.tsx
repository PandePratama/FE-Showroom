"use client";

import Button from "./Button";

export default function PromotionBanner() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-500/20 to-transparent" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

          <div className="relative px-8 py-12 lg:px-16 lg:py-20">
            <div className="max-w-2xl">
              <span className="inline-block bg-orange-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                Promo Spesial
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
                Dapatkan Diskon Hingga{' '}
                <span className="text-orange-400">Rp 50 Juta</span>
              </h2>
              <p className="mt-4 text-lg text-white/70">
                Promo terbatas bulan ini! Dapatkan potongan harga spesial untuk 
                pembelian mobil bekas pilihan. Ditambah bonus free service 1 tahun 
                dan garansi mesin 3 bulan.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/mobil" variant="orange" size="lg">
                  Klaim Promo Sekarang
                </Button>
                <Button href="/mobil" variant="secondary" size="lg">
                  Lihat Syarat & Ketentuan
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
