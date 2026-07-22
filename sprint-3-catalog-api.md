# Sprint 3 — Catalog Module API Documentation

## Base URL

```
http://localhost:8000/api/v1
```

## Authentication

Semua endpoint catalog membutuhkan **JWT token via cookie** (sama seperti auth).
Sertakan `credentials: 'include'` (fetch) atau `withCredentials: true` (axios).

## Permission Mapping

| Permission | Endpoints |
|------------|-----------|
| `brands.read` | `GET /brands`, `GET /brands/{uuid}` |
| `brands.manage` | `POST /brands`, `PUT /brands/{uuid}`, `DELETE /brands/{uuid}` |
| `products.read` | `GET /products`, `GET /products/{uuid}`, `GET /products/{uuid}/images` |
| `products.manage` | `POST /products`, `PUT /products/{uuid}`, `DELETE /products/{uuid}`, image CRUD |

---

## 1. Brand

### 1.1 List Brands

```
GET /brands
```

**Query Parameters:**

| Parameter | Type | Default | Keterangan |
|-----------|------|---------|------------|
| `per_page` | int | 10 | Jumlah per halaman |
| `page` | int | 1 | Halaman |
| `search` | string | — | Cari berdasarkan nama, slug |
| `is_active` | bool | — | Filter aktif/non-aktif |
| `sort_by` | string | `name` | Kolom sorting |
| `sort_order` | string | `asc` | `asc` / `desc` |

**Response:**
```json
{
  "success": true,
  "message": "Brand list retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-brand",
      "name": "Toyota",
      "slug": "toyota",
      "logo": null,
      "description": "...",
      "is_active": true,
      "products_count": 5,
      "created_at": "2026-07-09 12:00:00",
      "updated_at": "2026-07-09 12:00:00"
    }
  ],
  "meta": {
    "current_page": 1,
    "last_page": 1,
    "per_page": 10,
    "total": 1
  }
}
```

### 1.2 Create Brand

```
POST /brands
```

**Request Body:**
```json
{
  "name": "Toyota",
  "slug": "toyota",
  "logo": null,
  "description": "Toyota adalah merek mobil asal Jepang",
  "is_active": true
}
```

### 1.3 Get Brand Detail

```
GET /brands/{uuid}
```

**Response** — Sama seperti item di list, dengan `products_count`.

### 1.4 Update Brand

```
PUT /brands/{uuid}
```

**Request Body** — Semua field opsional (`sometimes`):
```json
{
  "name": "Toyota Motor",
  "slug": "toyota-motor",
  "description": "Updated description"
}
```

### 1.5 Delete Brand

```
DELETE /brands/{uuid}
```

**Response:**
```json
{
  "success": true,
  "message": "Brand deleted successfully",
  "data": null
}
```

---

## 2. Car Model

### 2.1 List Car Models

```
GET /car-models
```

**Query Parameters:**

| Parameter | Type | Default | Keterangan |
|-----------|------|---------|------------|
| `per_page` | int | 10 | Jumlah per halaman |
| `page` | int | 1 | Halaman |
| `search` | string | — | Cari berdasarkan nama, slug |
| `brand_id` | int | — | Filter berdasarkan brand |
| `sort_by` | string | `name` | Kolom sorting |
| `sort_order` | string | `asc` | `asc` / `desc` |

**Response:**
```json
{
  "success": true,
  "message": "Car model list retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-car-model",
      "brand_id": 1,
      "name": "Fortuner",
      "slug": "fortuner",
      "brand": {
        "id": 1,
        "uuid": "uuid-brand",
        "name": "Toyota",
        "slug": "toyota",
        "logo": null,
        "is_active": true,
        "created_at": "2026-07-09 12:00:00",
        "updated_at": "2026-07-09 12:00:00"
      },
      "products_count": 3,
      "created_at": "2026-07-09 12:00:00",
      "updated_at": "2026-07-09 12:00:00"
    }
  ],
  "meta": { "...": "..." }
}
```

### 2.2 Create Car Model

```
POST /car-models
```

**Request Body:**
```json
{
  "brand_id": 1,
  "name": "Fortuner",
  "slug": "fortuner"
}
```

### 2.3 Get Car Model Detail

```
GET /car-models/{uuid}
```

### 2.4 Update Car Model

```
PUT /car-models/{uuid}
```

**Request Body** — Semua field opsional:
```json
{
  "brand_id": 1,
  "name": "Fortuner GR Sport",
  "slug": "fortuner-gr-sport"
}
```

### 2.5 Delete Car Model

```
DELETE /car-models/{uuid}
```

---

## 3. Product

### 3.1 List Products

```
GET /products
```

**Query Parameters:**

| Parameter | Type | Default | Keterangan |
|-----------|------|---------|------------|
| `per_page` | int | 10 | Jumlah per halaman |
| `page` | int | 1 | Halaman |
| `search` | string | — | Cari berdasarkan title, sku, slug |
| `brand_id` | int | — | Filter brand |
| `car_model_id` | int | — | Filter car model |
| `branch_id` | int | — | Filter cabang |
| `year` | int | — | Filter tahun |
| `transmission` | string | — | `manual` / `automatic` |
| `fuel_type` | string | — | `petrol` / `diesel` / `electric` / `hybrid` |
| `price_min` | int | — | Harga minimal |
| `price_max` | int | — | Harga maksimal |
| `publish_status` | string | — | `draft` / `published` / `archived` |
| `featured` | bool | — | Produk unggulan |
| `sort_by` | string | `created_at` | Kolom sorting |
| `sort_order` | string | `desc` | `asc` / `desc` |

**Response:**
```json
{
  "success": true,
  "message": "Product list retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-product",
      "branch_id": 1,
      "brand_id": 1,
      "car_model_id": 1,
      "sku": "TOY-FORT-2020-001",
      "slug": "toyota-fortuner-2020",
      "title": "Toyota Fortuner 2020",
      "year": 2020,
      "color": "Hitam",
      "transmission": "automatic",
      "fuel_type": "diesel",
      "engine": "2.4L Diesel",
      "engine_capacity": 2400,
      "mileage": 45000,
      "price": 450000000,
      "description": "Mobil bekas Toyota Fortuner 2020 kondisi mulus...",
      "featured": true,
      "publish_status": "published",
      "published_at": "2026-07-09 12:00:00",
      "seo_title": null,
      "seo_description": null,
      "og_image": null,
      "canonical_url": null,
      "branch": {
        "id": 1,
        "code": "JKT01",
        "name": "Jakarta Pusat",
        "city": "Jakarta Pusat"
      },
      "brand": {
        "id": 1,
        "uuid": "uuid-brand",
        "name": "Toyota",
        "slug": "toyota"
      },
      "car_model": {
        "id": 1,
        "uuid": "uuid-car-model",
        "name": "Fortuner",
        "slug": "fortuner"
      },
      "primary_image": {
        "id": 1,
        "uuid": "uuid-image",
        "image_url": "https://pub-xxx.r2.dev/images/uuid-file.jpg",
        "path": "images/uuid-file.jpg",
        "is_primary": true,
        "sort_order": 0,
        "created_at": "2026-07-09 12:00:00",
        "updated_at": "2026-07-09 12:00:00"
      },
      "images": [],
      "created_by": { "id": 1, "name": "Super Administrator" },
      "updated_by": { "id": 1, "name": "Super Administrator" },
      "created_at": "2026-07-09 12:00:00",
      "updated_at": "2026-07-09 12:00:00"
    }
  ],
  "meta": { "...": "..." }
}
```

> **Catatan:** Field `branch`, `brand`, `car_model` hanya muncul ketika relasi di-load (saat list, hanya brand, carModel, branch, primaryImage yang ikut). Field `images` hanya muncul di detail (show).

### 3.2 Create Product

```
POST /products
```

**Request Body:**
```json
{
  "branch_id": 1,
  "brand_id": 1,
  "car_model_id": 1,
  "sku": "TOY-FORT-2020-001",
  "slug": "toyota-fortuner-2020",
  "title": "Toyota Fortuner 2020",
  "year": 2020,
  "color": "Hitam",
  "transmission": "automatic",
  "fuel_type": "diesel",
  "engine": "2.4L Diesel",
  "engine_capacity": 2400,
  "mileage": 45000,
  "price": 450000000,
  "description": "Mobil bekas...",
  "featured": false,
  "publish_status": "draft",
  "published_at": null,
  "seo_title": "Toyota Fortuner 2020 Bekas",
  "seo_description": "Jual Toyota Fortuner 2020 kondisi mulus...",
  "og_image": null,
  "canonical_url": null
}
```

### 3.3 Get Product Detail

```
GET /products/{uuid}
```

**Response** — Sama seperti item di list, dengan `images` (array) dan `brand`, `car_model`, `branch`, `created_by`, `updated_by` terisi penuh.

### 3.4 Update Product

```
PUT /products/{uuid}
```

**Request Body** — Semua field opsional. Sama seperti create.

### 3.5 Delete Product

```
DELETE /products/{uuid}
```

---

## 4. Product Images

Semua gambar disimpan ke **Cloudflare R2** bucket `showroom-mobil` folder `images/`.
Database hanya menyimpan path, Resource mengembalikan full URL.

### 4.1 List Images

```
GET /products/{product_uuid}/images
```

**Response:**
```json
{
  "success": true,
  "message": "Product images retrieved successfully",
  "data": [
    {
      "id": 1,
      "uuid": "uuid-image",
      "product_id": 1,
      "image_url": "https://pub-xxx.r2.dev/images/uuid-file.jpg",
      "path": "images/uuid-file.jpg",
      "is_primary": true,
      "sort_order": 0,
      "created_at": "2026-07-09 12:00:00",
      "updated_at": "2026-07-09 12:00:00"
    }
  ]
}
```

### 4.2 Upload Image

```
POST /products/{product_uuid}/images
```

**Request:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| `image` | file | ✅ | File gambar (max 5MB, format: jpeg/png/jpg/webp) |
| `is_primary` | bool | ❌ | Jadikan gambar utama |
| `sort_order` | int | ❌ | Urutan (default 0) |

### 4.3 Get Image Detail

```
GET /products/{product_uuid}/images/{image_uuid}
```

### 4.4 Update Image

```
PUT /products/{product_uuid}/images/{image_uuid}
```

**Request:** `multipart/form-data`

| Field | Type | Required | Keterangan |
|-------|------|----------|------------|
| `image` | file | ❌ | Ganti file gambar |
| `is_primary` | bool | ❌ | Jadikan gambar utama |
| `sort_order` | int | ❌ | Urutan |

### 4.5 Set Primary Image

```
PUT /products/images/{image_uuid}/primary
```

**Response:**
```json
{
  "success": true,
  "message": "Primary image updated successfully",
  "data": {
    "id": 1,
    "uuid": "uuid-image",
    "image_url": "https://pub-xxx.r2.dev/images/uuid-file.jpg",
    "is_primary": true,
    "...": "..."
  }
}
```

### 4.6 Delete Image

```
DELETE /products/{product_uuid}/images/{image_uuid}
```

> Gambar otomatis dihapus dari R2.

---

## 5. Frontend Implementation Notes

### Form Fields Reference

**Brand Form:**
```
name (text, required)
slug (text, required) — auto-generate dari name
logo (text, nullable) — URL logo
description (textarea, nullable)
is_active (boolean, default true)
```

**Car Model Form:**
```
brand_id (select, required) — dropdown dari GET /brands
name (text, required)
slug (text, required) — auto-generate dari name
```

**Product Form:**
```
branch_id (select, required) — dropdown dari GET /branches
brand_id (select, required) — dropdown dari GET /brands
car_model_id (select, required) — dropdown dari GET /car-models?brand_id=...
sku (text, required) — unique
slug (text, required) — unique, auto-generate dari title
title (text, required)
year (number, required) — 1900 - next year
color (text, required)
transmission (select, nullable) — manual / automatic
fuel_type (select, nullable) — petrol / diesel / electric / hybrid
engine (text, nullable) — misal "2.4L Diesel"
engine_capacity (number, nullable) — dalam cc
mileage (number, nullable) — dalam km
price (number, required) — dalam rupiah
description (textarea, nullable)
featured (boolean, default false)
publish_status (select) — draft / published / archived
seo_title (text, nullable)
seo_description (textarea, nullable)
```

### Dependent Dropdown

Car Model tergantung pada Brand. Saat user memilih brand, filter car models:

```js
// Contoh fetch car models by brand
async function getCarModelsByBrand(brandId) {
  const res = await fetch(`${API_BASE}/car-models?brand_id=${brandId}&per_page=100`, {
    credentials: 'include',
  });
  const json = await res.json();
  return json.data; // array of car models
}
```

### Upload Image dengan Axios

```js
const formData = new FormData();
formData.append('image', fileInput.files[0]);
formData.append('is_primary', true);

await axios.post(`${API_BASE}/products/${productUuid}/images`, formData, {
  withCredentials: true,
  headers: { 'Content-Type': 'multipart/form-data' },
});
```

### Product Filter UI

Berdasarkan query parameters yang didukung backend, filter yang bisa dibuat:

```
Branch      → dropdown dari GET /branches
Brand       → dropdown dari GET /brands
Car Model   → dropdown dari GET /car-models?brand_id=...
Transmisi   → radio: manual / automatic / all
Bahan Bakar → radio: petrol / diesel / electric / hybrid / all
Tahun       → range slider atau select tahun
Harga       → range input: price_min - price_max
Status      → select: draft / published / archived
Featured    → toggle
Search      → text input
```

---

## 6. Branch → Product Relationship

Setiap **Product** wajib terikat ke **1 Branch** (cabang). Tidak ada produk yang tidak memiliki cabang.

### 6.1 Alur Landing Page

```
User buka halaman landing page
        ↓
GET /banners/active        → tampilkan banner
GET /company-profile       → tampilkan info perusahaan
GET /branches              → tampilkan daftar cabang
        ↓
User pilih cabang
        ↓
GET /products?branch_id={branch_id}&publish_status=published
        ↓
Tampilkan daftar mobil di cabang tersebut
```

### 6.2 Filter Product by Branch

```
GET /products?branch_id=1&publish_status=published&per_page=12
```

### 6.3 Landing Page — Default (Semua Cabang)

Untuk landing page, bisa tidak mengirim `branch_id` agar menampilkan semua produk:

```
GET /products?publish_status=published&featured=true
```

Response `branch` di setiap produk bisa digunakan untuk menampilkan label cabang:

```json
{
  "title": "Toyota Fortuner 2020",
  "price": 450000000,
  "branch": {
    "id": 1,
    "code": "JKT01",
    "name": "Jakarta Pusat",
    "city": "Jakarta Pusat"
  }
}
```

### 6.4 Dashboard Admin — Filter by Branch

Admin membuat produk dan memilih cabang dari dropdown:

```
Step 1: GET /branches → populate dropdown branch
Step 2: User pilih branch
Step 3: GET /car-models?brand_id=... → populate dropdown model (jika brand sudah dipilih)
Step 4: Submit form → POST /products dengan branch_id terisi
```

### 6.5 Contoh: Tampilkan Produk per Cabang di Halaman Cabang

```js
// Halaman detail cabang — hanya tampilkan produk cabang tersebut
async function getBranchProducts(branchId) {
  const res = await fetch(`${API_BASE}/products?branch_id=${branchId}&publish_status=published&per_page=20`, {
    credentials: 'include',
  });
  const json = await res.json();
  return json.data;
}
```
