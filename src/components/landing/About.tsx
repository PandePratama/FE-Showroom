"use client";

import SectionHeader from "./SectionHeader";

const timeline = [
  { year: "2015", event: "ShowroomKu didirikan di Jakarta Selatan dengan 10 unit mobil" },
  { year: "2017", event: "Ekspansi cabang ke Tangerang dan Bekasi" },
  { year: "2019", event: "Mencapai 1.000 unit mobil terjual dan membuka cabang Bogor" },
  { year: "2021", event: "Meluncurkan platform digital dan menjangkau 5.000+ customer" },
  { year: "2023", event: "12 cabang aktif dengan 500+ unit mobil siap jual setiap bulan" },
  { year: "2025", event: "Menjadi showroom mobil bekas terpercaya dengan rating 4.9/5" },
];

export default function About() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              title="Tentang ShowroomKu"
              subtitle="Showroom mobil bekas terpercaya yang telah melayani ribuan customer sejak 2015"
              align="left"
            />
            <p className="text-gray-600 leading-relaxed mb-6">
              ShowroomKu adalah platform jual beli mobil bekas terpercaya yang telah beroperasi 
              sejak 2015. Kami berkomitmen memberikan mobil bekas berkualitas dengan harga 
              transparan dan proses yang mudah.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Dengan 12 cabang yang tersebar di Jabodetabek, kami hadir untuk memenuhi 
              kebutuhan mobil berkualitas bagi masyarakat Indonesia. Setiap mobil yang kami 
              jual telah melalui inspeksi 140+ titik untuk memastikan kondisi terbaik.
            </p>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-navy-900">500+</div>
                <div className="text-sm text-gray-500 mt-1">Mobil Tersedia</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-navy-900">12</div>
                <div className="text-sm text-gray-500 mt-1">Cabang</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-navy-900">5.000+</div>
                <div className="text-sm text-gray-500 mt-1">Customer</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gray-100 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">S</span>
                  </div>
                  <p className="text-navy-900 font-semibold">ShowroomKu</p>
                  <p className="text-navy-600 text-sm mt-1">Since 2015</p>
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-6">
              {timeline.map((item) => (
                <div key={item.year} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-navy-900 rounded-full" />
                    <div className="w-0.5 flex-1 bg-gray-200" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-orange-500">{item.year}</span>
                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
