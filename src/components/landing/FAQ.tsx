"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    id: 1,
    question: "Apakah semua mobil yang dijual dalam kondisi baik?",
    answer: "Ya, setiap mobil yang kami jual telah melalui inspeksi ketat 140+ titik oleh teknisi berpengalaman. Kami juga memberikan garansi mesin 3 bulan untuk ketenangan Anda.",
  },
  {
    id: 2,
    question: "Bagaimana proses pembelian mobil di ShowroomKu?",
    answer: "Prosesnya mudah: (1) Pilih mobil yang Anda minati, (2) Hubungi sales untuk jadwal test drive, (3) Datang ke cabang untuk inspeksi langsung, (4) Proses pembayaran dan dokumen, (5) Mobil siap dibawa pulang! Proses bisa selesai dalam 3 jam.",
  },
  {
    id: 3,
    question: "Apakah tersedia opsi pembiayaan kredit?",
    answer: "Tentu! Kami bekerja sama dengan berbagai bank ternama seperti BCA, Mandiri, BRI, BNI, dan perusahaan pembiayaan lainnya. Tim kami akan membantu mengurus pengajuan kredit dengan proses cepat.",
  },
  {
    id: 4,
    question: "Apakah harga yang tertera sudah termasuk biaya lainnya?",
    answer: "Harga yang tertera adalah harga bersih yang transparan. Tim kami akan menjelaskan seluruh rincian biaya termasuk BBN, balik nama, dan lainnya sebelum transaksi dilakukan.",
  },
  {
    id: 5,
    question: "Bagaimana jika mobil yang saya incar tidak tersedia di cabang terdekat?",
    answer: "Kami dapat membantu memindahkan mobil dari cabang lain ke cabang pilihan Anda. Proses biasanya memakan waktu 1-2 hari kerja.",
  },
  {
    id: 6,
    question: "Apakah bisa test drive sebelum membeli?",
    answer: "Tentu bisa! Kami sangat menganjurkan test drive sebelum memutuskan membeli. Silakan hubungi cabang terdekat untuk menjadwalkan test drive.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Pertanyaan Umum"
          subtitle="Temukan jawaban atas pertanyaan yang sering diajukan"
        />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                aria-expanded={openId === faq.id}
              >
                <span className="font-semibold text-navy-900 pr-8">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openId === faq.id && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
