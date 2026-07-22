import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import BranchHero from "@/components/branch/BranchHero";
import BranchProducts from "@/components/branch/BranchProducts";
import BranchPromo from "@/components/branch/BranchPromo";
import BranchAbout from "@/components/branch/BranchAbout";
import BranchSales from "@/components/branch/BranchSales";
import BranchGallery from "@/components/branch/BranchGallery";
import BranchTestimonials from "@/components/branch/BranchTestimonials";
import BranchMap from "@/components/branch/BranchMap";
import BranchFAQ from "@/components/branch/BranchFAQ";
import BranchCTA from "@/components/branch/BranchCTA";
import { getBranch, getAllBranchSlugs, findBranchBySlug } from "@/lib/branch-data";
import type { BranchDetail } from "@/components/landing/types";
import { mapProductToCar } from "@/lib/map-product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

function toSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function matchBranch(slug: string, data: any[]): any | undefined {
  return data.find(
    (b: any) =>
      b.code?.toLowerCase() === slug ||
      b.slug === slug ||
      b.code === slug ||
      toSlug(b.city || "") === slug ||
      toSlug(b.name || "") === slug ||
      b.name?.toLowerCase().includes(slug) ||
      slug.includes(toSlug(b.city || ""))
  );
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs: string[] = [];
  getAllBranchSlugs().forEach((s) => { if (!slugs.includes(s)) slugs.push(s); });
  try {
    const body = await fetchJson(`${API_URL}/branches?per_page=50`);
    if (body?.data) {
      (body.data as any[]).forEach((b: any) => {
        const s = (b.code?.toLowerCase() || toSlug(b.city || b.name || ""));
        if (s && !slugs.includes(s)) slugs.push(s);
      });
    }
  } catch {}
  return slugs.map((slug) => ({ slug }));
}

async function fetchJson(url: string, timeoutMs = 5000): Promise<any> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const body = await res.json();
    return body;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function getBranchFromApi(slug: string): Promise<BranchDetail | null> {
  try {
    const body = await fetchJson(`${API_URL}/branches?per_page=50`);
    if (!body) return null;
    const data = body.data || [];
    const found = matchBranch(slug, data);
    if (!found) return null;

    const hardcoded = findBranchBySlug(slug) || getBranch(found.code) || getBranch(toSlug(found.city || "")) || getBranch(toSlug(found.name || ""));

    let cars: any[] = [];
    try {
      const productBody = await fetchJson(`${API_URL}/products?publish_status=published&branch_id=${found.id}&per_page=50`);
      if (productBody?.data) {
        cars = productBody.data.map(mapProductToCar);
      }
    } catch {}

    return {
      id: found.id,
      slug: found.code?.toLowerCase() || slug,
      name: found.name || "ShowroomKu",
      address: found.address || `${found.city || ""}, ${found.province || ""}`,
      phone: found.phone || "-",
      whatsapp: found.phone?.replace(/[^0-9]/g, "") || "6281234567890",
      email: found.email || undefined,
      image: found.image_url || "/images/car/placeholder.jpg",
      map_url: found.google_maps || undefined,
      open_hours: "08:00",
      close_hours: "20:00",
      car_count: cars.length || hardcoded?.car_count || 0,
      headline: hardcoded?.headline || `Mobil Bekas Berkualitas di ${found.city || slug}`,
      subheadline: hardcoded?.subheadline || `Kunjungi ${found.name} dan temukan mobil impian Anda.`,
      banner: found.image_url || "/images/car/placeholder.jpg",
      established_year: hardcoded?.established_year || 2015,
      total_sold: hardcoded?.total_sold || 0,
      total_customers: hardcoded?.total_customers || 0,
      description: hardcoded?.description || `Cabang ${found.name} melayani penjualan mobil bekas berkualitas.`,
      history: hardcoded?.history || "",
      facilities: hardcoded?.facilities || [],
      images: hardcoded?.images || [],
      video_url: hardcoded?.video_url,
      latitude: found.latitude,
      longitude: found.longitude,
      faqs: hardcoded?.faqs || [],
      sales: hardcoded?.sales || [],
      testimonials: hardcoded?.testimonials || [],
      cars,
      promos: hardcoded?.promos || [],
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const branch = await getBranchFromApi(slug) || getBranch(slug);

  if (!branch) return { title: "Cabang tidak ditemukan" };

  const city = branch.name.split(" ").pop() || slug;
  const title = `Showroom Mobil Bekas ${city} | ShowroomKu`;
  const description = `Cari mobil bekas berkualitas di ${branch.name}. Tersedia ${branch.car_count} mobil berbagai merk dengan harga terbaik. Inspeksi 140+ titik, garansi 3 bulan.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://showroomku.com/cabang/${slug}`,
      images: [{ url: "https://showroomku.com/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: `https://showroomku.com/cabang/${slug}` },
  };
}

export default async function BranchPage({ params }: Props) {
  const { slug } = await params;
  const branch = (await getBranchFromApi(slug)) || getBranch(slug);

  if (!branch) notFound();

  const jsonLd: any = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: branch.name,
        description: branch.description,
        image: branch.image,
        address: { "@type": "PostalAddress", streetAddress: branch.address },
        telephone: branch.phone,
        email: branch.email,
        openingHours: `Mo-Su ${branch.open_hours}-${branch.close_hours}`,
        url: `https://showroomku.com/cabang/${slug}`,
        parentOrganization: { "@type": "Organization", name: "ShowroomKu" },
      },
    ],
  };

  if (branch.faqs.length > 0) {
    jsonLd["@graph"].push({
      "@type": "FAQPage",
      mainEntity: branch.faqs.map((f: any) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (branch.cars.length > 0) {
    branch.cars.forEach((car: any) => {
      jsonLd["@graph"].push({
        "@type": "Product",
        name: `${car.brand} ${car.model} ${car.year}`,
        brand: car.brand,
        model: car.model,
        description: `Mobil ${car.condition} ${car.brand} ${car.model} tahun ${car.year} di ${branch.name}. Transmisi ${car.transmission}, ${car.fuel}, ${car.mileage} km.`,
        offers: {
          "@type": "Offer",
          price: car.price,
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
        },
      });
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <BranchHero branch={branch} />
        <BranchProducts branch={branch} />
        <BranchPromo branch={branch} />
        <BranchAbout branch={branch} />
        <BranchSales branch={branch} />
        <BranchGallery branch={branch} />
        <BranchTestimonials branch={branch} />
        <BranchMap branch={branch} />
        <BranchFAQ branch={branch} />
        <BranchCTA branch={branch} />
      </main>
      <Footer />
    </>
  );
}
