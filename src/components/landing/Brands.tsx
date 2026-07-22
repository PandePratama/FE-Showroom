"use client";

const brands = [
  { name: "Toyota", logo: "/images/brand/brand-01.svg" },
  { name: "Honda", logo: "/images/brand/brand-02.svg" },
  { name: "BMW", logo: "/images/brand/brand-03.svg" },
  { name: "Mercedes", logo: "/images/brand/brand-04.svg" },
  { name: "Daihatsu", logo: "/images/brand/brand-05.svg" },
  { name: "Mitsubishi", logo: "/images/brand/brand-06.svg" },
  { name: "Suzuki", logo: "/images/brand/brand-07.svg" },
  { name: "Nissan", logo: "/images/brand/brand-08.svg" },
  { name: "Hyundai", logo: "/images/brand/brand-09.svg" },
  { name: "Wuling", logo: "/images/brand/brand-10.svg" },
];

export default function Brands() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
          Berbagai Merek Tersedia
        </p>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-6 items-center justify-items-center opacity-40">
          {brands.map((brand) => (
            <div key={brand.name} className="h-8 grayscale hover:grayscale-0 transition-all duration-300">
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-full w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
