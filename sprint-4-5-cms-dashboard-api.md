# Sprint 4 & 5 — CMS, Dashboard & Audit Log API Documentation

## Base URL

```
http://localhost:8000/api/v1
```

## Authentication

Semua endpoint (kecuali disebut **public**) membutuhkan JWT token via cookie (`credentials: 'include'` / `withCredentials: true`).

---

## 1. Banner

### 1.1 List Banners (Admin)

```
GET /banners
```

**Permission:** `banners.manage`

**Query Parameters:**

| Parameter | Type | Default | Keterangan |
|-----------|------|---------|------------|
| `per_page` | int | 10 | Jumlah per halaman |
| `page` | int | 1 | Halaman |
| `is_active` | bool | — | Filter aktif/non-aktif |
| `sort_by` | string | `sort_order` | Kolom sorting |
| `sort_order` | string | `asc` | `asc` / `desc` |

**Response:**
```json
{
  "success": true,
  "message": "Banner list retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-banner",
      "title": "Promo Akhir Tahun",
      "image_url": "https://pub-xxx.r2.dev/banner/uuid-file.jpg",
      "path": "banner/uuid-file.jpg",
      "url": "https://example.com/promo",
      "publish_start": "2026-07-01 00:00:00",
      "publish_end": "2026-08-31 23:59:59",
      "sort_order": 1,
      "is_active": true,
      "created_at": "2026-07-10 12:00:00",
      "updated_at": "2026-07-10 12:00:00"
    }
  ],
  "meta": { "...": "..." }
}
```

### 1.2 Active Banners (Public — Landing Page)

```
GET /banners/active
```

**Response:** Array banner yang sedang aktif (is_active = true, dalam rentang publish_start — publish_end).

### 1.3 Create Banner

```
POST /banners
```

**Request:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| `title` | string | ✅ | Judul banner (max 255) |
| `image` | file | ✅ | Gambar (max 5MB, jpeg/png/jpg/webp) |
| `url` | string | ❌ | Link tujuan |
| `publish_start` | datetime | ❌ | `Y-m-d H:i:s` atau `Y-m-d\TH:i` |
| `publish_end` | datetime | ❌ | Harus setelah `publish_start` |
| `sort_order` | int | ❌ | Urutan tampil (default 0) |
| `is_active` | bool | ❌ | Default true |

### 1.4 Get Banner Detail

```
GET /banners/{uuid}
```

### 1.5 Update Banner

```
PUT /banners/{uuid}
```

**Request:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| `title` | string | ❌ | |
| `image` | file | ❌ | Ganti gambar |
| `url` | string | ❌ | |
| `publish_start` | datetime | ❌ | |
| `publish_end` | datetime | ❌ | |
| `sort_order` | int | ❌ | |
| `is_active` | bool | ❌ | |

### 1.6 Delete Banner

```
DELETE /banners/{uuid}
```

> Gambar otomatis dihapus dari R2.

---

## 2. Company Profile

Hanya 1 record (single row). Tidak perlu create/list terpisah.

### 2.1 Get Company Profile (Public)

```
GET /company-profile
```

**Response:**
```json
{
  "success": true,
  "message": "Company profile retrieved successfully",
  "data": {
    "id": 1,
    "uuid": "uuid-company",
    "company_name": "Showroom Mobil Bekas",
    "about": "Kami adalah perusahaan...",
    "vision": "Menjadi yang terbaik...",
    "mission": "Menyediakan mobil berkualitas...",
    "address": "Jl. Contoh No. 123, Jakarta",
    "email": "info@showroom.com",
    "phone": "021-12345678",
    "maps_embed": "<iframe src='...'></iframe>",
    "logo_url": "https://pub-xxx.r2.dev/company/uuid-logo.png",
    "logo_path": "company/uuid-logo.png",
    "favicon_url": "https://pub-xxx.r2.dev/company/uuid-favicon.ico",
    "favicon_path": "company/uuid-favicon.ico",
    "created_at": "2026-07-10 12:00:00",
    "updated_at": "2026-07-10 12:00:00"
  }
}
```

### 2.2 Update Company Profile

```
PUT /company-profile
```

**Permission:** `company.manage`

**Request:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| `company_name` | string | ✅ | Nama perusahaan |
| `about` | text | ❌ | Tentang perusahaan |
| `vision` | text | ❌ | Visi |
| `mission` | text | ❌ | Misi |
| `address` | text | ❌ | Alamat |
| `email` | email | ❌ | |
| `phone` | string | ❌ | |
| `maps_embed` | text | ❌ | Embed HTML Google Maps |
| `logo` | file | ❌ | Logo (max 2MB, jpeg/png/jpg/webp) |
| `favicon` | file | ❌ | Favicon (max 1MB, jpeg/png/jpg/webp/ico) |

---

## 3. Settings (Key-Value Store)

Settings menyimpan konfigurasi umum aplikasi berbasis key-value.

### 3.1 Public Settings (Public — Landing Page)

```
GET /settings/public
```

**Response:** Flat key-value object (tanpa pagination, hanya `is_public = true`).
```json
{
  "success": true,
  "message": "Public settings retrieved successfully",
  "data": {
    "site_name": "Showroom Mobil",
    "site_description": "Jual mobil bekas berkualitas",
    "whatsapp_number": "6281234567890"
  }
}
```

### 3.2 List All Settings (Admin)

```
GET /settings
```

**Permission:** `settings.manage`

| Parameter | Type | Keterangan |
|-----------|------|------------|
| `is_public` | bool | Filter public/non-public |
| `module` | string | Filter prefix key (e.g. `site.`, `social.`) |

### 3.3 Create Setting

```
POST /settings
```

```json
{
  "key": "site_name",
  "value": "Showroom Mobil",
  "type": "string",
  "is_public": true
}
```

### 3.4 Get/Update/Delete Setting

```
GET    /settings/{uuid}
PUT    /settings/{uuid}
DELETE /settings/{uuid}
```

---

## 4. Dashboard Statistics

```
GET /dashboard/stats
```

**Permission:** none (bisa diakses semua user yang sudah login)

**Response:**
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "total_brands": 10,
    "total_car_models": 25,
    "total_products": 100,
    "total_users": 5,
    "featured_products": 8,
    "products_by_status": {
      "draft": 20,
      "published": 75,
      "archived": 5
    },
    "products_by_brand": [
      { "brand": "Toyota", "total": 30 },
      { "brand": "Honda", "total": 25 }
    ],
    "recent_products": [
      {
        "id": 1,
        "uuid": "uuid-product",
        "title": "Toyota Fortuner 2020",
        "price": 450000000,
        "publish_status": "published",
        "brand": "Toyota",
        "car_model": "Fortuner",
        "primary_image": "https://pub-xxx.r2.dev/images/uuid.jpg",
        "created_at": "2026-07-10 12:00:00"
      }
    ]
  }
}
```

---

## 5. Audit Logs (Read-Only)

### 5.1 List Audit Logs

```
GET /audit-logs
```

**Permission:** `audit-logs.read`

| Parameter | Type | Keterangan |
|-----------|------|------------|
| `per_page` | int | Default 20 |
| `page` | int | |
| `module` | string | Filter modul (e.g. `product`, `user`) |
| `action` | string | Filter aksi (e.g. `created`, `updated`, `deleted`) |
| `user_id` | int | Filter user |
| `date_from` | date | `Y-m-d` |
| `date_to` | date | `Y-m-d` |

**Response:**
```json
{
  "success": true,
  "message": "Audit log list retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-log",
      "user_id": 1,
      "user": {
        "id": 1,
        "name": "Super Administrator",
        "email": "admin@example.com"
      },
      "module": "product",
      "action": "created",
      "url": "http://localhost:8000/api/v1/products",
      "method": "POST",
      "ip_address": "172.20.0.1",
      "user_agent": "Mozilla/5.0...",
      "old_values": null,
      "new_values": { "title": "Toyota Fortuner", "price": 450000000 },
      "created_at": "2026-07-10 12:00:00"
    }
  ],
  "meta": { "...": "..." }
}
```

### 5.2 Get Audit Log Detail

```
GET /audit-logs/{uuid}
```

---

## 6. Permission Summary (New)

| Permission | Module | Endpoints |
|------------|--------|-----------|
| `banners.manage` | cms | Banner CRUD |
| `company.manage` | cms | Update company profile |
| `settings.manage` | cms | Settings CRUD |
| `audit-logs.read` | monitoring | Read audit logs |

---

## 7. Frontend Implementation Notes

### Upload Image ke Banner (Axios)

```js
const formData = new FormData();
formData.append('title', 'Promo Akhir Tahun');
formData.append('image', fileInput.files[0]);
formData.append('url', 'https://example.com');
formData.append('is_active', true);

await axios.post(`${API_BASE}/banners`, formData, {
  withCredentials: true,
  headers: { 'Content-Type': 'multipart/form-data' },
});
```

### Update Company Profile dengan Upload

```js
const formData = new FormData();
formData.append('company_name', 'Showroom Mobil');
formData.append('about', 'Tentang kami...');
if (logoFile) formData.append('logo', logoFile);
if (faviconFile) formData.append('favicon', faviconFile);

// PUT dengan multipart perlu _method trick
formData.append('_method', 'PUT');
await axios.post(`${API_BASE}/company-profile`, formData, {
  withCredentials: true,
  headers: { 'Content-Type': 'multipart/form-data' },
});
```

### Dashboard Cards — Layout Saran

```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│  Brands  │ │  Models  │ │ Products │ │  Users   │
│    10    │ │    25    │ │   100    │ │    5     │
└──────────┘ └──────────┘ └──────────┘ └──────────┘

┌─────────────────┐ ┌─────────────────┐
│ Products by     │ │ Products by     │
│ Status          │ │ Brand           │
│ ┌─── Draft 20   │ │ Toyota    30    │
│ │ Published 75  │ │ Honda     25    │
│ └ Archived 5    │ │ Suzuki    15    │
└─────────────────┘ └─────────────────┘

┌─────────────────────────────────────┐
│ Recent Products (5 latest)          │
│ - Toyota Fortuner 2020   Rp450jt    │
│ - Honda Civic 2021       Rp350jt    │
└─────────────────────────────────────┘
```

### Audit Log Table — Kolom yang Ditampilkan

| Kolom | Sumber Data |
|-------|-------------|
| Waktu | `created_at` |
| User | `user.name` |
| Modul | `module` |
| Aksi | `action` |
| URL | `url` |
| Method | `method` |
| IP | `ip_address` |
| Changes | `old_values` → `new_values` (tampilkan diff) |
