"use client";

import { useState } from "react";
import { BranchDetail } from "@/components/landing/types";
import SectionHeader from "@/components/landing/SectionHeader";

export default function BranchFAQ({ branch }: { branch: BranchDetail }) {
  const [openId, setOpenId] = useState<number | null>(null);

  if (branch.faqs.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-gray-50" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={`FAQ ${branch.name.split(" ").pop()}`}
          subtitle="Pertanyaan umum seputar cabang ini"
        />
        <div className="space-y-3">
          {branch.faqs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                aria-expanded={openId === faq.id}
              >
                <span className="font-semibold text-navy-900 pr-8">{faq.question}</span>
                <svg className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${openId === faq.id ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
