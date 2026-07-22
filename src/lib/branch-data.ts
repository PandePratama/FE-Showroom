import { BranchDetail } from "@/components/landing/types";

const branchesData: Record<string, BranchDetail> = {
  "denpasar": {
    id: 5, slug: "denpasar", name: "ShowroomKu Denpasar",
    headline: "Mobil Bekas Berkualitas di Denpasar",
    subheadline: "Kami hadir di pusat kota Denpasar dengan koleksi mobil bekas pilihan. Dapatkan penawaran spesial untuk wilayah Bali & Nusa Tenggara.",
    banner: "/images/car/denpasar-banner.jpg",
    image: "/images/car/denpasar.jpg",
    address: "Jl. Sunset Road No. 88, Kuta, Badung, Bali 80361",
    phone: "(0361) 7654321", whatsapp: "6281234567895",
    email: "denpasar@showroomku.com",
    open_hours: "08:00", close_hours: "21:00",
    car_count: 45, established_year: 2019, total_sold: 1200, total_customers: 1100,
    description: "Cabang Denpasar adalah pusat showroom mobil bekas premium untuk wilayah Bali dan Indonesia Timur. Kami menyediakan berbagai pilihan mobil bekas berkualitas dengan layanan terbaik.",
    history: "ShowroomKu Denpasar didirikan pada tahun 2019 untuk melayani kebutuhan masyarakat Bali akan mobil bekas berkualitas. Dalam waktu singkat, cabang Denpasar telah melayani lebih dari 1.100 pelanggan dan menjadi showroom mobil bekas terpercaya di Bali.",
    map_url: "https://maps.google.com/?q=-8.6500,115.2167",
    latitude: -8.6500, longitude: 115.2167,
    facilities: [
      { id: 1, name: "Area Display 1.000 m²" },
      { id: 2, name: "Ruang Tungu AC" },
      { id: 3, name: "Area Parkir Luas" },
      { id: 4, name: "Ruang Test Drive" },
      { id: 5, name: "Kafe & Mushola" },
      { id: 6, name: "Layanan Kredit" },
    ],
    images: [
      "/images/car/denpasar-1.jpg",
      "/images/car/denpasar-2.jpg",
      "/images/car/denpasar-3.jpg",
    ],
    faqs: [
      { id: 1, question: "Apakah tersedia layanan antar untuk wilayah Bali?", answer: "Ya, kami menyediakan layanan antar untuk wilayah Bali dan sekitarnya. Biaya antar disesuaikan dengan jarak." },
      { id: 2, question: "Apakah ada garansi khusus untuk pembelian di cabang Denpasar?", answer: "Tentu. Selain garansi mesin 3 bulan, kami juga memberikan layanan free check-up 30 hari untuk pembelian di cabang Denpasar." },
      { id: 3, question: "Bagaimana proses balik nama untuk mobil di Bali?", answer: "Kami membantu proses balik nama untuk wilayah Bali dengan biaya yang transparan. Proses biasanya selesai dalam 3-7 hari kerja." },
    ],
    sales: [
      { id: 1, name: "Made Wijaya", photo: "", whatsapp: "6281234567895", position: "Kepala Cabang" },
      { id: 2, name: "Komang Ayu", photo: "", whatsapp: "6281234567896", position: "Sales Senior" },
      { id: 3, name: "Ketut Adi", photo: "", whatsapp: "6281234567897", position: "Sales Konsultan" },
      { id: 4, name: "Nyoman Rina", photo: "", whatsapp: "6281234567898", position: "Sales Executive" },
    ],
    testimonials: [
      { id: 1, name: "I Wayan Suarsana", rating: 5, comment: "Pelayanan di cabang Denpasar sangat memuaskan. Sales-nya ramah dan membantu proses dari awal sampai akhir.", car_model: "Toyota Fortuner 2022" },
      { id: 2, name: "Ni Luh Putu", rating: 5, comment: "Mobil yang saya beli kondisinya seperti baru. Terima kasih ShowroomKu Denpasar!", car_model: "Honda Brio 2023" },
      { id: 3, name: "Gede Ariawan", rating: 4, comment: "Proses cepat dan transparan. Recommended untuk yang cari mobil bekas di Bali.", car_model: "Daihatsu Xenia 2022" },
    ],
    promos: [
      { id: 1, title: "Promo Bali", description: "Diskon 5% untuk pembelian tunai di cabang Denpasar. Promo berlaku hingga akhir bulan.", valid_until: "2026-08-31", discount: "5%", terms: "Minimal pembelian Rp 150 juta. Tidak dapat digabung dengan promo lain.", is_active: true },
    ],
    cars: [
      { id: 101, brand: "Toyota", model: "Fortuner VRZ", year: 2022, price: 485000000, original_price: 620000000, transmission: "Automatic", fuel: "Diesel", mileage: 35000, location: "Denpasar", thumbnail: "/images/car/toyota-fortuner.jpg", images: [], condition: "Bekas", whatsapp: "6281234567895", slug: "toyota-fortuner-vrz-2022" },
      { id: 102, brand: "Honda", model: "CR-V Turbo", year: 2023, price: 525000000, transmission: "CVT", fuel: "Bensin", mileage: 15000, location: "Denpasar", thumbnail: "/images/car/honda-crv.jpg", images: [], condition: "Bekas", whatsapp: "6281234567895", slug: "honda-crv-turbo-2023" },
      { id: 103, brand: "Mitsubishi", model: "Pajero Sport", year: 2021, price: 515000000, original_price: 650000000, transmission: "Automatic", fuel: "Diesel", mileage: 40000, location: "Denpasar", thumbnail: "/images/car/mitsubishi-pajero.jpg", images: [], condition: "Bekas", is_promoted: true, whatsapp: "6281234567895", slug: "mitsubishi-pajero-sport-2021" },
      { id: 104, brand: "Suzuki", model: "Ertiga Hybrid", year: 2023, price: 265000000, transmission: "Manual", fuel: "Hybrid", mileage: 10000, location: "Denpasar", thumbnail: "/images/car/suzuki-ertiga.jpg", images: [], condition: "Bekas", whatsapp: "6281234567895", slug: "suzuki-ertiga-hybrid-2023" },
      { id: 105, brand: "Daihatsu", model: "Terios", year: 2022, price: 235000000, transmission: "Automatic", fuel: "Bensin", mileage: 22000, location: "Denpasar", thumbnail: "/images/car/daihatsu-terios.jpg", images: [], condition: "Bekas", whatsapp: "6281234567895", slug: "daihatsu-terios-2022" },
      { id: 106, brand: "Nissan", model: "X-Trail", year: 2021, price: 345000000, transmission: "CVT", fuel: "Bensin", mileage: 28000, location: "Denpasar", thumbnail: "/images/car/nissan-xtrail.jpg", images: [], condition: "Bekas", whatsapp: "6281234567895", slug: "nissan-xtrail-2021" },
    ],
  },

  "jakarta": {
    id: 1, slug: "jakarta", name: "ShowroomKu Jakarta Selatan",
    headline: "Pusat Mobil Bekas Premium di Jakarta",
    subheadline: "Terletak di jantung ibu kota, kami menyediakan koleksi mobil bekas premium dengan layanan eksklusif untuk Anda.",
    banner: "/images/car/jakarta-banner.jpg",
    image: "/images/car/jaksel.jpg",
    address: "Jl. Fatmawati No. 123, Cilandak, Jakarta Selatan 12430",
    phone: "(021) 7654321", whatsapp: "6281234567890",
    email: "jakarta@showroomku.com",
    open_hours: "08:00", close_hours: "20:00",
    car_count: 85, established_year: 2015, total_sold: 3500, total_customers: 3200,
    description: "Cabang utama ShowroomKu yang berlokasi di Jakarta Selatan. Sebagai pusat operasional, kami menyediakan koleksi mobil bekas terlengkap dengan standar kualitas tertinggi.",
    history: "ShowroomKu Jakarta Selatan adalah cabang pertama yang didirikan pada tahun 2015. Berlokasi strategis di Jalan Fatmawati, cabang ini telah menjadi destinasi utama pencari mobil bekas berkualitas di Jakarta.",
    map_url: "https://maps.google.com/?q=-6.3000,106.7833",
    latitude: -6.3000, longitude: 106.7833,
    facilities: [
      { id: 1, name: "Area Display 2.500 m²" },
      { id: 2, name: "Ruang Tungu VIP" },
      { id: 3, name: "Area Parkir Valet" },
      { id: 4, name: "Ruang Test Drive 1 km" },
      { id: 5, name: "Kafe Premium" },
      { id: 6, name: "Mushola & Toilet" },
      { id: 7, name: "Ruang Kredit" },
    ],
    images: [
      "/images/car/jaksel-1.jpg",
      "/images/car/jaksel-2.jpg",
      "/images/car/jaksel-3.jpg",
    ],
    faqs: [
      { id: 1, question: "Apakah parkir tersedia di cabang Jakarta Selatan?", answer: "Ya, kami menyediakan area parkir yang luas dan layanan valet untuk kenyamanan Anda." },
      { id: 2, question: "Apakah bisa test drive di hari Minggu?", answer: "Cabang Jakarta Selatan buka setiap hari termasuk Minggu dan hari libur nasional. Test drive bisa dilakukan kapan saja selama jam operasional." },
      { id: 3, question: "Apakah tersedia layanan kredit mobil bekas?", answer: "Kami bekerja sama dengan 10+ bank dan perusahaan pembiayaan. Tim kredit kami siap membantu pengajuan dengan proses cepat." },
    ],
    sales: [
      { id: 1, name: "Andi Pratama", photo: "", whatsapp: "6281234567890", position: "Kepala Cabang" },
      { id: 2, name: "Rina Wijaya", photo: "", whatsapp: "6281234567891", position: "Sales Senior" },
      { id: 3, name: "Budi Hartono", photo: "", whatsapp: "6281234567892", position: "Sales Konsultan" },
    ],
    testimonials: [
      { id: 1, name: "Ahmad Rizki", rating: 5, comment: "Pengalaman beli mobil bekas paling menyenangkan di Jakarta. Sales ramah dan jujur.", car_model: "BMW X5 2021" },
      { id: 2, name: "Sari Dewi", rating: 5, comment: "Mobil sesuai deskripsi, proses cepat, garansi mesin bikin tenang.", car_model: "Honda CR-V 2023" },
    ],
    promos: [
      { id: 1, title: "Promo Jakarta", description: "Diskon 10% untuk pembelian mobil pertama di cabang Jakarta Selatan.", valid_until: "2026-09-30", discount: "10%", terms: "Berlaku untuk pembelian pertama. Minimal pembelian Rp 200 juta.", is_active: true },
    ],
    cars: [
      { id: 1, brand: "Toyota", model: "Fortuner VRZ", year: 2022, price: 495000000, original_price: 620000000, transmission: "Automatic", fuel: "Diesel", mileage: 35000, location: "Jakarta Selatan", thumbnail: "/images/car/toyota-fortuner.jpg", images: [], condition: "Bekas", is_featured: true, whatsapp: "6281234567890", slug: "toyota-fortuner-vrz-2022" },
      { id: 2, brand: "Honda", model: "CR-V Turbo", year: 2023, price: 535000000, transmission: "CVT", fuel: "Bensin", mileage: 18000, location: "Jakarta Pusat", thumbnail: "/images/car/honda-crv.jpg", images: [], condition: "Bekas", is_featured: true, whatsapp: "6281234567890", slug: "honda-crv-turbo-2023" },
      { id: 3, brand: "BMW", model: "X5 xDrive40i", year: 2021, price: 1250000000, original_price: 1800000000, transmission: "Automatic", fuel: "Bensin", mileage: 42000, location: "Jakarta Barat", thumbnail: "/images/car/bmw-x5.jpg", images: [], condition: "Bekas", is_featured: true, whatsapp: "6281234567890", slug: "bmw-x5-xdrive40i-2021" },
      { id: 4, brand: "Mercedes-Benz", model: "C 200 Avantgarde", year: 2022, price: 875000000, transmission: "Automatic", fuel: "Bensin", mileage: 25000, location: "Jakarta Selatan", thumbnail: "/images/car/mercedes-c200.jpg", images: [], condition: "Bekas", is_featured: true, whatsapp: "6281234567890", slug: "mercedes-c200-avantgarde-2022" },
      { id: 5, brand: "Toyota", model: "Innova Zenix Hybrid", year: 2024, price: 625000000, transmission: "CVT", fuel: "Hybrid", mileage: 5000, location: "Tangerang", thumbnail: "/images/car/toyota-innova.jpg", images: [], condition: "Baru", whatsapp: "6281234567890", slug: "toyota-innova-zenix-hybrid-2024" },
      { id: 6, brand: "Honda", model: "Brio RS", year: 2023, price: 185000000, transmission: "CVT", fuel: "Bensin", mileage: 15000, location: "Jakarta Timur", thumbnail: "/images/car/honda-brio.jpg", images: [], condition: "Bekas", whatsapp: "6281234567890", slug: "honda-brio-rs-2023" },
      { id: 7, brand: "Mitsubishi", model: "Pajero Sport Dakar", year: 2022, price: 545000000, original_price: 680000000, transmission: "Automatic", fuel: "Diesel", mileage: 30000, location: "Depok", thumbnail: "/images/car/mitsubishi-pajero.jpg", images: [], condition: "Bekas", is_promoted: true, whatsapp: "6281234567890", slug: "mitsubishi-pajero-sport-dakar-2022" },
      { id: 8, brand: "Suzuki", model: "Ertiga Hybrid", year: 2023, price: 275000000, transmission: "Manual", fuel: "Hybrid", mileage: 12000, location: "Jakarta Selatan", thumbnail: "/images/car/suzuki-ertiga.jpg", images: [], condition: "Bekas", whatsapp: "6281234567890", slug: "suzuki-ertiga-hybrid-2023" },
    ],
  },

  "bandung": {
    id: 6, slug: "bandung", name: "ShowroomKu Bandung",
    headline: "Mobil Bekas Terbaik di Kota Kembang",
    subheadline: "Nikmati pengalaman beli mobil bekas yang nyaman di cabang Bandung. Koleksi lengkap dengan harga spesial untuk wilayah Jawa Barat.",
    banner: "/images/car/bandung-banner.jpg",
    image: "/images/car/bandung.jpg",
    address: "Jl. Raya Kopo No. 256, Katapang, Bandung 40921",
    phone: "(022) 7654321", whatsapp: "6281234567899",
    email: "bandung@showroomku.com",
    open_hours: "08:00", close_hours: "20:00",
    car_count: 55, established_year: 2020, total_sold: 1800, total_customers: 1700,
    description: "Cabang Bandung hadir untuk melayani kebutuhan mobil bekas berkualitas di Jawa Barat. Dengan koleksi yang terus diperbarui, kami siap membantu Anda menemukan mobil impian.",
    history: "Sejak didirikan tahun 2020, ShowroomKu Bandung telah menjadi pilihan utama masyarakat Jawa Barat dalam mencari mobil bekas berkualitas. Dengan pelayanan ramah khas Sunda, kami berkomitmen memberikan pengalaman terbaik.",
    map_url: "https://maps.google.com/?q=-6.9500,107.6167",
    latitude: -6.9500, longitude: 107.6167,
    facilities: [
      { id: 1, name: "Area Display 1.500 m²" },
      { id: 2, name: "Ruang Tungu AC" },
      { id: 3, name: "Area Parkir Luas" },
      { id: 4, name: "Ruang Test Drive" },
      { id: 5, name: "Kafe & Mushola" },
    ],
    images: [
      "/images/car/bandung-1.jpg",
      "/images/car/bandung-2.jpg",
    ],
    faqs: [
      { id: 1, question: "Apakah ada layanan antar untuk wilayah Bandung Raya?", answer: "Ya, kami melayani pengiriman untuk wilayah Bandung Raya, Cimahi, dan sekitarnya." },
      { id: 2, question: "Bagaimana dengan uji emisi untuk mobil di Bandung?", answer: "Kami memastikan semua mobil yang dijual telah lulus uji emisi sesuai standar Kota Bandung." },
    ],
    sales: [
      { id: 1, name: "Asep Supriadi", photo: "", whatsapp: "6281234567899", position: "Kepala Cabang" },
      { id: 2, name: "Rina Marlina", photo: "", whatsapp: "6281234567900", position: "Sales Senior" },
    ],
    testimonials: [
      { id: 1, name: "Dedi Kusnadi", rating: 5, comment: "Cabang Bandung pelayanannya ramah, proses cepat. Mobil yang saya beli kondisi prima.", car_model: "Toyota Avanza 2022" },
      { id: 2, name: "Siti Nurlela", rating: 4, comment: "Salesnya membantu banget, dijelaskan detail. Proses kredit juga diurusin.", car_model: "Honda Brio 2023" },
    ],
    promos: [
      { id: 1, title: "Promo Bandung", description: "Gratis biaya balik nama untuk pembelian di bulan ini. Khusus cabang Bandung.", is_active: true },
    ],
    cars: [
      { id: 201, brand: "Toyota", model: "Avanza Veloz", year: 2022, price: 245000000, transmission: "Automatic", fuel: "Bensin", mileage: 25000, location: "Bandung", thumbnail: "/images/car/toyota-avanza.jpg", images: [], condition: "Bekas", whatsapp: "6281234567899", slug: "toyota-avanza-veloz-2022" },
      { id: 202, brand: "Honda", model: "Mobilio RS", year: 2021, price: 195000000, transmission: "Manual", fuel: "Bensin", mileage: 18000, location: "Bandung", thumbnail: "/images/car/honda-mobilio.jpg", images: [], condition: "Bekas", whatsapp: "6281234567899", slug: "honda-mobilio-rs-2021" },
      { id: 203, brand: "Daihatsu", model: "Sigra", year: 2023, price: 155000000, transmission: "Manual", fuel: "Bensin", mileage: 8000, location: "Bandung", thumbnail: "/images/car/daihatsu-sigra.jpg", images: [], condition: "Bekas", whatsapp: "6281234567899", slug: "daihatsu-sigra-2023" },
      { id: 204, brand: "Suzuki", model: "XL7", year: 2022, price: 275000000, original_price: 320000000, transmission: "Automatic", fuel: "Bensin", mileage: 15000, location: "Bandung", thumbnail: "/images/car/suzuki-xl7.jpg", images: [], condition: "Bekas", is_promoted: true, whatsapp: "6281234567899", slug: "suzuki-xl7-2022" },
    ],
  },
};

export function getBranch(slug: string): BranchDetail | undefined {
  return branchesData[slug];
}

export function findBranchBySlug(slug: string): BranchDetail | undefined {
  if (branchesData[slug]) return branchesData[slug];
  const s = slug.toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/^-|$/g, "");
  return Object.values(branchesData).find(
    (b) => b.slug === s || b.name?.toLowerCase().replace(/[^a-z0-9]/g, "").includes(s)
  );
}

export function getAllBranchSlugs(): string[] {
  return Object.keys(branchesData);
}
