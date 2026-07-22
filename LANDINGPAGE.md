# Dokumentasi Landing Page — Showroom Mobil Bekas

---

## Daftar Isi

1. [Sitemap](#1-sitemap)
2. [User Journey](#2-user-journey)
3. [Layout Landing Page](#3-layout-landing-page)
4. [Wireframe ASCII](#4-wireframe-ascii)
5. [Penjelasan Setiap Section](#5-penjelasan-setiap-section)
6. [Rekomendasi Warna](#6-rekomendasi-warna)
7. [Rekomendasi Typography](#7-rekomendasi-typography)
8. [Design System](#8-design-system)
9. [Komponen UI](#9-komponen-ui)
10. [Responsive Layout](#10-responsive-layout)
11. [SEO Strategy](#11-seo-strategy)
12. [CRO Strategy](#12-cro-strategy)
13. [Performance Strategy](#13-performance-strategy)
14. [Accessibility Strategy](#14-accessibility-strategy)
15. [Best Practice Next.js](#15-best-practice-nextjs)

---

## 1. Sitemap

```
/
├── / (Landing Page)
├── /mobil (Katalog Mobil)
│   └── /mobil/[slug] (Detail Mobil)
├── /cabang (Daftar Cabang)
│   └── /cabang/[slug] (Detail Cabang)
└── /tentang (Tentang Kami / Company Profile)
```

---

## 2. User Journey

### Journey 1: Pengguna Baru (Awareness)
```
Buka Website → Hero Section → Statistik → Search Bar → Featured Cars → Why Choose Us → CTA WhatsApp
```
Pengguna baru langsung melihat hero yang kuat, statistik sebagai social proof, dan langsung bisa mencari mobil.

### Journey 2: Pencari Mobil Spesifik (Consideration)
```
Search Bar → Filter (Merk, Model, Tahun, Harga) → Hasil Pencarian → Product Card → Detail Mobil → WhatsApp Sales
```
Pengguna yang sudah tahu mobil apa yang diinginkan bisa langsung menggunakan filter dan menghubungi sales.

### Journey 3: Pembanding (Comparison)
```
Buka Website → Featured Cars → Latest Cars → Product Card → Bandingkan → Detail Mobil → Test Drive → WhatsApp
```
Pengguna yang ingin membandingkan beberapa mobil bisa melihat grid produk dan detail lengkap.

### Journey 4: Pencari Cabang (Location Based)
```
Hero → Branches Section → Pilih Cabang → Detail Cabang → Google Maps → Kunjungi Cabang
```
Pengguna yang ingin datang langsung ke showroom.

---

## 3. Layout Landing Page

### Urutan Section (dengan alasan UX)

| No | Section | Fungsi | Alasan UX |
|----|---------|--------|-----------|
| 1 | **Header** | Navigasi utama, branding, CTA WhatsApp | Harus muncul pertama, fixed/sticky untuk akses cepat |
| 2 | **Hero** | First impression, value proposition, statistik | <10 detik jawab "apa yang dijual" dan "apakah terpercaya" |
| 3 | **Search Bar** | Pencarian cepat | Setelah tertarik, user langsung bisa mencari |
| 4 | **Featured Cars** | Mobil pilihan | Social proof melalui mobil unggulan |
| 5 | **Brands** | Logo merek tersedia | Meyakinkan variasi pilihan |
| 6 | **Latest Cars** | Mobil terbaru | Dorongan FOMO (Fear of Missing Out) |
| 7 | **Promotion Banner** | Promo spesial | Mendorong konversi dengan diskon |
| 8 | **Why Choose Us** | Keunggulan | Membangun kepercayaan dan alasan memilih |
| 9 | **About** | Company profile & timeline | Kredibilitas perusahaan |
| 10 | **Branches** | Lokasi cabang | Informasi praktis untuk kunjungan |
| 11 | **Testimonials** | Review customer | Social proof dari pengalaman nyata |
| 12 | **FAQ** | Pertanyaan umum | Mengatasi objection sebelum konversi |
| 13 | **CTA WhatsApp** | Call-to-action final | Konversi terakhir setelah semua informasi |
| 14 | **Footer** | Navigasi lengkap, kontak, copyright | Informasi tambahan dan SEO |

---

## 4. Wireframe ASCII

```
┌─────────────────────────────────────────────────────┐
│                  HEADER (FIXED)                      │
│  [Logo]  Beranda  Mobil  Cabang  Tentang  [WA]     │
├─────────────────────────────────────────────────────┤
│                                                      │
│                   HERO SECTION                       │
│   ╔═══════════════════════════════════════════════╗  │
│   ║  ★ Showroom Mobil Bekas Terpercaya          ║  │
│   ║                                             ║  │
│   ║  Temukan Mobil Impian Anda                  ║  │
│   ║  Mudah & Cepat                               ║  │
│   ║                                             ║  │
│   ║  [Lihat Koleksi]  [Temukan Cabang]         ║  │
│   ║                                             ║  │
│   ║  500+ Mobil | 12 Cabang | 5.000+ Cust     ║  │
│   ╚═══════════════════════════════════════════════╝  │
│                                                      │
├─────────────────────────────────────────────────────┤
│                 SEARCH BAR                            │
│  ┌─────────────────────────────────────────────┐    │
│  │ Merk │ Model │ Tahun │ Harga │ Transmisi │🔍│    │
│  └─────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────┤
│               FEATURED CARS (Grid 4 kolom)          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │ Foto │ │ Foto │ │ Foto │ │ Foto │             │
│  │ Harga│ │ Harga│ │ Harga│ │ Harga│             │
│  │ Info │ │ Info │ │ Info │ │ Info │             │
│  └──────┘ └──────┘ └──────┘ └──────┘             │
│              [Lihat Semua Mobil]                    │
├─────────────────────────────────────────────────────┤
│                   BRANDS (Logo grid)                 │
│  Toyota  Honda  BMW  Mercedes  Daihatsu ...         │
├─────────────────────────────────────────────────────┤
│               LATEST CARS (Grid 4 kolom)             │
│  (sama seperti Featured Cars)                        │
├─────────────────────────────────────────────────────┤
│              PROMOTION BANNER                        │
│  ╔═══════════════════════════════════════════════╗  │
│  ║  🏷 Promo Spesial                            ║  │
│  ║  Diskon Hingga Rp 50 Juta!                   ║  │
│  ║  [Klaim Promo]                               ║  │
│  ╚═══════════════════════════════════════════════╝  │
├─────────────────────────────────────────────────────┤
│              WHY CHOOSE US (Grid 3 kolom)            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │ 🔒 Icon  │ │ 💰 Icon  │ │ ✅ Icon  │           │
│  │ Inspeksi │ │ Harga    │ │ Garansi  │           │
│  │ 140+ pt  │ │ Terbaik  │ │ 3 Bulan  │           │
│  └──────────┘ └──────────┘ └──────────┘           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │ 🏢 Icon  │ │ ⚡ Icon  │ │ 📍 Icon  │           │
│  │ 12 Cabang│ │ Proses   │ │ Lokasi   │           │
│  │          │ │ Cepat    │ │ Strategis│           │
│  └──────────┘ └──────────┘ └──────────┘           │
├─────────────────────────────────────────────────────┤
│              ABOUT + TIMELINE                        │
│  ┌──────────────────┐ ┌──────────────────┐         │
│  │ Teks Company     │ │ Timeline:        │         │
│  │ Profile          │ │ 2015 • Berdiri   │         │
│  │                  │ │ 2017 • Ekspansi  │         │
│  │ 500+ | 12 | 5K+  │ │ 2025 • 4.9/5    │         │
│  └──────────────────┘ └──────────────────┘         │
├─────────────────────────────────────────────────────┤
│               BRANCHES (Grid 4 kolom)                │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │ Foto │ │ Foto │ │ Foto │ │ Foto │             │
│  │ Almt │ │ Almt │ │ Almt │ │ Almt │             │
│  │ [WA] │ │ [WA] │ │ [WA] │ │ [WA] │             │
│  └──────┘ └──────┘ └──────┘ └──────┘             │
│              [Lihat Semua Cabang]                    │
├─────────────────────────────────────────────────────┤
│              TESTIMONIALS (Grid 4 kolom)             │
│  ⭐⭐⭐⭐⭐  ⭐⭐⭐⭐⭐  ⭐⭐⭐⭐  ⭐⭐⭐⭐⭐    │
│  "Keren!"     "Mantap!"   "Bagus!"   "Top!"        │
│  — Ahmad      — Sari      — Budi     — Dian        │
├─────────────────────────────────────────────────────┤
│                    FAQ (Accordion)                   │
│  ▼ Apakah semua mobil dalam kondisi baik?           │
│  ▼ Bagaimana proses pembelian?                      │
│  ▼ Apakah ada opsi kredit?                          │
│  ▼ Apakah bisa test drive?                          │
├─────────────────────────────────────────────────────┤
│              CTA WHATSAPP                            │
│  ╔═══════════════════════════════════════════════╗  │
│  ║           💬 Siap Dapatkan Mobil Impian?      ║  │
│  ║       Hubungi Sales via WhatsApp 24/7        ║  │
│  ║         [Hubungi Sales via WhatsApp]         ║  │
│  ╚═══════════════════════════════════════════════╝  │
├─────────────────────────────────────────────────────┤
│                    FOOTER                            │
│  ┌──────┬────────┬────────┬────────┐               │
│  │ Logo │ Perush │ Mobil  │ Cabang │               │
│  │ Sosmed│ -Ttg   │ -Semua │ -Jaksel│               │
│  │ Almt  │ -Karir │ -Baru  │ -Jakpus│               │
│  │ Kontak│ -Blog  │ -Bekas │ -Tng   │               │
│  │       │ -Priv  │ -Promo │ -Bksi  │               │
│  └──────┴────────┴────────┴────────┘               │
│              © 2026 ShowroomKu                       │
└─────────────────────────────────────────────────────┘
```

---

## 5. Penjelasan Setiap Section

### 5.1 Header
- **Fungsi**: Navigasi utama, branding, akses cepat ke WhatsApp
- **UX Notes**: Fixed/sticky, transparan saat di hero, solid saat scroll
- **Mobile**: Hamburger menu dengan slide-down drawer
- **CTA**: Tombol WhatsApp selalu terlihat

### 5.2 Hero
- **Fungsi**: First impression dalam <3 detik
- **Headline**: "Temukan Mobil Impian Anda Mudah & Cepat"
- **Subheadline**: Value proposition (kualitas, inspeksi, harga)
- **CTA**: "Lihat Koleksi Mobil" (primary) + "Temukan Cabang" (secondary)
- **Statistik**: 4 angka besar (social proof)
- **Visual**: Gradient navy dengan subtle pattern

### 5.3 Search Bar
- **Fungsi**: Pencarian cepat untuk user yang sudah siap
- **Filter**: Merk, Model, Tahun, Harga, Transmisi, Cabang
- **UX**: Muncul setelah hero, z-index lebih tinggi (overlap)
- **Desktop**: All filters visible
- **Mobile**: Collapsible/search page

### 5.4 Featured Cars
- **Fungsi**: Menampilkan mobil pilihan terbaik
- **Layout**: Grid 4 kolom (desktop), 2 (tablet), 1 (mobile)
- **Card**: Foto, label kondisi, harga, spesifikasi singkat, tombol detail + WA

### 5.5 Brands
- **Fungsi**: Menunjukkan variasi merek yang tersedia
- **Layout**: Grid logo dengan grayscale, hover jadi color
- **UX**: Tidak overload, hanya logo + nama

### 5.6 Latest Cars
- **Fungsi**: FOMO — mobil baru datang
- **Layout**: Sama dengan Featured Cars
- **UX**: Bedakan dengan badge "Baru" atau "Promo"

### 5.7 Promotion Banner
- **Fungsi**: Mendorong konversi dengan penawaran spesial
- **Visual**: Full-width card dengan gradient
- **CTA**: "Klaim Promo Sekarang"
- **UX**: Timer/scarcity (opsional)

### 5.8 Why Choose Us
- **Fungsi**: Mengatasi keraguan, membangun trust
- **6 Poin**: Inspeksi, Harga, Garansi, Cabang, Proses, Lokasi
- **Layout**: Grid 3 kolom dengan icon + judul + deskripsi

### 5.9 About
- **Fungsi**: Company profile, kredibilitas
- **Timeline**: Perjalanan perusahaan sejak 2015
- **Statistik**: 500+ mobil, 12 cabang, 5.000+ customer

### 5.10 Branches
- **Fungsi**: Informasi lokasi praktis
- **Card**: Foto cabang, alamat, jam operasional, jumlah mobil, WA
- **CTA**: "Lihat Cabang" + WhatsApp langsung

### 5.11 Testimonials
- **Fungsi**: Social proof dari customer nyata
- **Card**: Rating bintang, testimoni, nama, model mobil
- **Layout**: Grid 4 kolom

### 5.12 FAQ
- **Fungsi**: Mengatasi objection sebelum konversi
- **Accordion**: 6 pertanyaan umum dengan jawaban detail
- **SEO**: Rich snippet (FAQ Schema)

### 5.13 CTA WhatsApp
- **Fungsi**: Final call-to-action
- **Visual**: Full-width green gradient card
- **CTA**: Tombol WhatsApp dengan teks pre-filled

### 5.14 Footer
- **Fungsi**: Navigasi lengkap, kontak, copyright
- **Grid**: 5 kolom (brand, perusahaan, mobil, cabang, kontak)
- **SEO**: Link internal, schema Organization

---

## 6. Rekomendasi Warna

| Role | Warna | Hex | Penggunaan |
|------|-------|-----|------------|
| **Primary** | Navy Blue | `#0f1d3d` | Header, Hero, Button utama, Footer |
| **Primary Light** | Navy 600 | `#1e3b6e` | Hover states |
| **Secondary** | White | `#ffffff` | Background card, kontras dengan navy |
| **Accent** | Orange | `#fb6514` | CTA, badge promo, highlight |
| **Accent Hover** | Orange 600 | `#ec4a0a` | Hover states accent |
| **Success** | Green | `#12b76a` | WhatsApp button, badge "Hemat" |
| **Success Hover** | Green 600 | `#039855` | Hover WA button |
| **Danger** | Red | `#f04438` | Error, sold badge |
| **Warning** | Yellow | `#fdb022` | Rating bintang |
| **Background** | Light Gray | `#f9fafb` | Section background |
| **Text Primary** | Gray 900 | `#101828` | Headings |
| **Text Secondary** | Gray 500 | `#667085` | Body text |
| **Border** | Gray 200 | `#e4e7ec` | Card borders |

### Variasi Navy
```
Navy 50:  #f0f3f9
Navy 100: #d9e0ed
Navy 200: #b3c1db
Navy 300: #7d95c1
Navy 400: #4a6aa3
Navy 500: #2c4d87
Navy 600: #1e3b6e
Navy 700: #1a2e58
Navy 800: #17264a
Navy 900: #0f1d3d
Navy 950: #0a1228
```

### Color Psychology
- **Navy**: Kepercayaan, profesionalisme, stabilitas, kemewahan
- **Orange**: Energi, aksi, antusiasme, CTA
- **White**: Kebersihan, kesederhanaan, premium
- **Green**: Kesuksesan, pertumbuhan, aman (WhatsApp)

---

## 7. Rekomendasi Typography

### Primary Font: **Outfit** (Google Font)
- Type: Sans-serif, geometric, modern
- Weight: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- Penggunaan: Body text, headings, UI elements

### Font Scale
```
Desktop:
  H1: 72px/90px   font-bold
  H2: 48px/60px   font-bold
  H3: 36px/44px   font-bold
  H4: 24px/32px   font-semibold
  Body: 16px/28px font-normal
  Small: 14px/20px font-medium
  Tiny: 12px/18px  font-medium

Mobile:
  H1: 36px/44px
  H2: 28px/36px
  H3: 24px/32px
  H4: 20px/28px
```

### Hierarchy
- **Hero Headline**: Text-5xl to text-7xl, Bold, White
- **Section Title**: Text-3xl to text-5xl, Bold, Navy
- **Section Subtitle**: Text-lg, Normal, Gray
- **Car Card Title**: Text-lg, Bold, Navy
- **Car Price**: Text-2xl, Bold, Navy
- **Body Text**: Text-base, Normal, Gray-600

---

## 8. Design System

### 8.1 Spacing Grid
```
Base unit: 4px
Space scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96
```
- Section padding: `py-16` (64px) desktop, `py-16` mobile
- Gutter grid: `gap-6` (24px)
- Card padding: `p-5` (20px) or `p-6` (24px)

### 8.2 Border Radius
- Cards: `rounded-2xl` (16px)
- Buttons: `rounded-xl` (12px)
- Inputs: `rounded-xl` (12px)
- Badges: `rounded-lg` (8px) or `rounded-full`
- Small icons: `rounded-xl` (12px)

### 8.3 Shadows
```css
--shadow-card: 0 1px 3px rgba(16,24,40,0.1), 0 1px 2px rgba(16,24,40,0.06)
--shadow-hover: 0 4px 6px rgba(16,24,40,0.08), 0 12px 16px rgba(16,24,40,0.08)
--shadow-button: 0 4px 6px rgba(15,29,61,0.15)
--shadow-hero-cta: 0 4px 6px rgba(251,101,20,0.3)
```

### 8.4 Transitions
```css
--transition-fast: 150ms ease
--transition-base: 200ms ease
--transition-slow: 300ms ease
```
- Card hover: `hover:-translate-y-1 hover:shadow-xl` (300ms)
- Button hover: Color change (200ms)
- Navigation: Background change on scroll (300ms)

### 8.5 Breakpoints
```
2xsm: 375px
xsm: 425px
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
3xl: 2000px
```

---

## 9. Komponen UI

### 9.1 Button
- Variants: `primary`, `outline`, `ghost`, `orange`, `whatsapp`
- Sizes: `sm` (32px), `md` (44px), `lg` (56px)
- States: default, hover, active, disabled
- Props: href (Link), onClick, icon, fullWidth, className

### 9.2 CarCard
- **Image**: 4:3 aspect, lazy loaded, condition badge overlay
- **Content**: Title, price, spec grid (transmisi, km, lokasi, fuel)
- **Actions**: Detail button + WhatsApp icon button
- **States**: Default, hover (translateY + shadow)

### 9.3 Badge
- Variants: `condition` (navy), `promo` (orange), `sale` (green)
- Used on: CarCard, Hero stats
- Style: Small, bold, uppercase

### 9.4 SearchBar/Filter
- Desktop: Horizontal row of select dropdowns
- Mobile: Collapsible panel
- Filter options: Brand, Model, Year, Price range, Transmission, Fuel, Branch
- Sort: Terbaru, Termurah, Termahal, Tahun

### 9.5 Accordion (FAQ)
- States: Collapsed / Expanded
- Icon: Chevron rotates on expand
- Accessibility: `aria-expanded`, keyboard navigation

### 9.6 SectionHeader
- Props: title, subtitle, align (center/left)
- Pattern: Used consistently across all sections

### 9.7 Footer
- 5-column grid (brand + 4 link groups)
- Social media icons
- Contact info (address, phone, hours)
- Copyright

---

## 10. Responsive Layout

### 10.1 Desktop (>1024px)
- Max-width: `1280px` (container)
- Car grid: 4 columns
- Hero: Full background, text + CTA left
- Search: Full horizontal row
- Why Choose Us: 3 columns
- Branches: 4 columns
- Testimonials: 4 columns

### 10.2 Tablet (640-1024px)
- Max-width: `100%` with padding
- Car grid: 2 columns
- Hero: Smaller text, stats in 2x2 grid
- Search: Wrap to 2 rows
- Why Choose Us: 2 columns
- Branches: 2 columns
- Testimonials: 2 columns

### 10.3 Mobile (<640px)
- Padding: 16px each side
- Car grid: 1 column
- Hero: Compact text, stacked CTA buttons
- Search: Hidden/collapsible
- Why Choose Us: 1 column
- Branches: 1 column
- Testimonials: 1 column
- Nav: Hamburger menu

---

## 11. SEO Strategy

### 11.1 Semantic HTML
- `<header>` for navigation
- `<main>` for primary content
- `<section>` with id for each section
- `<article>` for product cards
- `<nav>` for navigation links
- `<footer>` for footer
- `<h1>` to `<h6>` hierarchy

### 11.2 Heading Hierarchy
```
H1: "Temukan Mobil Impian Anda Mudah & Cepat" (Hero)
H2: Section titles (Mobil Pilihan, Kenapa Memilih Kami, etc.)
H3: Card titles (Toyota Fortuner VRZ 2022, etc.)
H4: Sub-section headers
```

### 11.3 Schema.org
- **Organization**: Showroom name, logo, address, contact
- **LocalBusiness**: Each branch
- **Product**: Each car (name, brand, model, year, price, mileage)
- **FAQ**: FAQ accordion with Question/Answer
- **Review**: Testimonials with rating
- **BreadcrumbList**: Navigation path

### 11.4 Open Graph / Twitter Card
```html
<meta property="og:title" content="ShowroomKu - Mobil Bekas Berkualitas" />
<meta property="og:description" content="Temukan mobil impian Anda..." />
<meta property="og:image" content="https://.../og-image.jpg" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
```

### 11.5 Technical SEO
- Canonical URL on every page
- Meta title: `"ShowroomKu - Mobil Bekas Berkualitas | {page_title}"`
- Meta description: Unique, 150-160 chars, includes keyword
- Image alt text: Describe the car (brand, model, year)
- URL structure: `/mobil/{brand}-{model}-{year}` (kebab-case)
- Breadcrumbs: `Beranda > Mobil > Toyota Fortuner 2022`

### 11.6 Performance SEO (Core Web Vitals)
- LCP < 2.5s: Optimize hero image, use Next/Image
- FID < 100ms: Minimize JS, code splitting
- CLS < 0.1: Set image dimensions, avoid layout shift

---

## 12. CRO Strategy (Conversion Rate Optimization)

### 12.1 Key Conversion Points
1. **Hero CTA** → "Lihat Koleksi Mobil" (primary action)
2. **Search Bar** → Filter and search (intent capture)
3. **WhatsApp Button** → On every car card (micro-conversion)
4. **Promotion Banner** → Scarcity/discount (macro-conversion)
5. **CTA WhatsApp** → Final call-to-action (macro-conversion)

### 12.2 CRO Principles Applied
| Principle | Implementation |
|-----------|---------------|
| **Above the fold clarity** | Hero answers "what" + "why" in <3s |
| **Social proof** | Stats, testimonials, brand logos |
| **Scarcity** | Promo banner, "Promo" badge |
| **Reducing friction** | WhatsApp langsung, search filter |
| **Trust signals** | Inspeksi 140+ titik, garansi 3 bulan |
| **Clear CTA** | Orange buttons, contrasting colors |
| **Mobile optimization** | Touch-friendly, fast loading |
| **FOMO** | "Latest Cars", "Promo" badges |

### 12.3 WhatsApp Pre-filled Text
```text
Halo ShowroomKu, saya tertarik dengan {brand} {model} ({year}) 
yang dipasang dengan harga {price}. Apakah masih tersedia?
```
Pre-filled text mengurangi friction dan meningkatkan kualitas lead.

---

## 13. Performance Strategy

### Target Lighthouse Scores
```
Performance:      > 95
Accessibility:    > 95
Best Practices:   > 95
SEO:              > 95
```

### 13.1 Image Optimization
- Use `next/image` with `priority` for hero image
- Lazy loading for below-fold images
- Proper `sizes` attribute for responsive images
- WebP format (Next.js auto-converts)
- Placeholder blur for car images

### 13.2 Code Splitting
- Next.js automatic code splitting per route
- Dynamic imports for heavy components (maps, video)
- `next/dynamic` for client-only components

### 13.3 CSS Optimization
- Tailwind CSS v4 (purge unused styles)
- No render-blocking CSS
- Minimal custom CSS

### 13.4 JS Bundle
- Minimal third-party JS
- No unnecessary animations/library
- `use client` only where needed
- Server components where possible

### 13.5 Caching
- Next.js static generation (SSG) for landing page
- ISR for dynamic content
- Browser caching for static assets
- CDN for images (R2/Cloudflare)

### 13.6 Font Optimization
- Google Fonts via `next/font` (self-hosted)
- Font subsetting
- `font-display: swap` (or `optional`)

---

## 14. Accessibility Strategy

### WCAG 2.1 AA Compliance

| Criteria | Implementation |
|----------|---------------|
| **1.1.1 Non-text Content** | Alt text on all images, aria-labels on icons |
| **1.4.3 Contrast Ratio** | Navy (#0f1d3d) on White → 13.5:1 (AAA) |
| **1.4.4 Resize Text** | Relative units (rem), no text loss at 200% |
| **2.1.1 Keyboard** | All interactive elements accessible via Tab |
| **2.4.1 Bypass Blocks** | Skip to main content link |
| **2.4.4 Link Purpose** | Descriptive link text |
| **3.3.2 Labels** | Form fields have labels |
| **4.1.2 Name, Role, Value** | ARIA attributes on custom components |

### 14.1 Keyboard Navigation
- All buttons/links focusable
- Visible focus ring (`focus:ring`)
- Accordion: Enter/Space to toggle
- Dropdown: Arrow keys to navigate
- Escape to close modals/menus

### 14.2 ARIA Attributes
- `aria-label` on icon-only buttons
- `aria-expanded` on accordion/menu toggles
- `aria-current="page"` on active nav link
- `role="navigation"` on nav
- `role="button"` on clickable divs

### 14.3 Focus Management
- Mobile menu: Focus trap when open
- Accordion: Focus stays on toggle
- Skip link: First focusable element

---

## 15. Best Practice Next.js

### 15.1 App Router Structure
```
src/app/
  (landing)/          # Route group untuk landing page (public)
    layout.tsx        # Minimal layout (tanpa admin sidebar)
    page.tsx          # Landing page utama
    mobil/
      page.tsx        # Katalog mobil (client component with filters)
      [slug]/
        page.tsx      # Detail mobil
    cabang/
      page.tsx        # Daftar cabang
    tentang/
      page.tsx        # About page
  (admin)/            # Route group untuk admin dashboard
    layout.tsx        # Layout with sidebar + header
    dashboard/
      page.tsx        # Dashboard admin
    ...
  layout.tsx          # Root layout (font, providers)
  globals.css         # Global CSS + Tailwind
```

### 15.2 Component Architecture
```
Server Components (default):
- Landing page sections (Hero, FeaturedCars, etc.)
- SEO metadata
- Static content

Client Components ("use client"):
- Header (scroll effect, mobile menu)
- SearchBar (interactive filters)
- CarCard (hover effects)
- FAQ (accordion toggle)
- Mobil page (filter state)
- Any component with useState/useEffect
```

### 15.3 Data Fetching Strategy
```typescript
// Landing page — static generation
export const dynamic = 'force-static';

// Car detail page — SSR
export const dynamic = 'force-dynamic';

// Car catalog — client-side fetch with loading
"use client";
// SWR or fetch inside useEffect
```

### 15.4 API Integration
```typescript
// app/api.ts — API client
import { apiClient } from "@/lib/api";

// Example: fetch cars
const cars = await apiClient.get<Car[]>("/cars");
```

### 15.5 Metadata (SEO)
```typescript
// page.tsx — Static metadata
export const metadata: Metadata = {
  title: "ShowroomKu - Mobil Bekas Berkualitas",
  description: "Temukan mobil impian Anda...",
  openGraph: { ... },
};

// Dynamic metadata
export async function generateMetadata({ params }): Promise<Metadata> {
  const car = await getCar(params.slug);
  return { title: `${car.brand} ${car.model} ${car.year}` };
}
```

### 15.6 Image Handling
```tsx
// Good — optimized
<Image
  src={car.thumbnail}
  alt={`${car.brand} ${car.model} ${car.year}`}
  fill
  className="object-cover"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>

// Bad — unoptimized
<img src={car.thumbnail} alt="" />
```

### 15.7 Performance Patterns
- Use `next/link` for client-side navigation
- Use `next/font` for optimized fonts
- Use `next/image` for optimized images
- Group providers in root layout
- Route groups for different layouts
- Dynamic imports for heavy third-party components

---

## File Structure yang Dibuat

```
src/components/landing/
├── types.ts           # Shared TypeScript types
├── Button.tsx         # Reusable button component
├── SectionHeader.tsx  # Reusable section header
├── CarCard.tsx        # Car product card
├── Header.tsx         # Navigation header (fixed)
├── Hero.tsx           # Hero section with stats
├── SearchBar.tsx      # Quick search filters
├── FeaturedCars.tsx   # Featured cars grid
├── Brands.tsx         # Brand logo strip
├── LatestCars.tsx     # Latest arrivals grid
├── PromotionBanner.tsx # Promo/discount banner
├── WhyChooseUs.tsx    # 6 value propositions
├── About.tsx          # Company profile + timeline
├── Branches.tsx       # Branch cards grid
├── Testimonials.tsx   # Customer reviews
├── FAQ.tsx            # Accordion FAQ
├── CTAWhatsApp.tsx    # Final WhatsApp CTA
└── Footer.tsx         # Full footer

src/app/(landing)/
├── layout.tsx         # Landing layout (empty wrapper)
├── page.tsx           # Landing page assembly
├── mobil/
│   ├── page.tsx       # Car catalog page
│   └── [slug]/
│       └── page.tsx   # Car detail page
├── cabang/
│   └── page.tsx       # Branches page
└── tentang/
    └── page.tsx       # About page
```

---

## Cara Menjalankan

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start
```

Landing page dapat diakses di: **`http://localhost:3000`**
