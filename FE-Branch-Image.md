# Branch - Image Upload (FE Integration)

## Content-Type

Semua request **CREATE** dan **UPDATE** harus menggunakan `multipart/form-data` (bukan `application/json`) karena ada upload file.

---

## 1. Create Branch

**`POST /api/branches`**

### Form Data

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `code` | string | yes | max 20, unique |
| `name` | string | yes | max 150 |
| `city` | string | yes | max 100 |
| `province` | string | yes | max 100 |
| `address` | string | no | |
| `postal_code` | string | no | max 10 |
| `latitude` | number | no | -90 s/d 90 |
| `longitude` | number | no | -180 s/d 180 |
| `google_maps` | string | no | |
| `phone` | string | no | max 30 |
| `email` | email | no | max 100 |
| `image` | file | no | **jpeg/png/jpg/webp, max 5MB** |
| `is_active` | boolean | no | |

### Contoh (JavaScript - Fetch)

```js
const formData = new FormData();
formData.append('code', 'BDG-01');
formData.append('name', 'Showroom Bandung');
formData.append('city', 'Bandung');
formData.append('province', 'Jawa Barat');
formData.append('image', fileInput.files[0]);

fetch('/api/branches', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
    // jangan set Content-Type, biarkan browser set otomatis
  },
  body: formData,
});
```

### Response (201)

```json
{
  "success": true,
  "message": "Branch created successfully",
  "data": {
    "id": "uuid-branch",
    "code": "BDG-01",
    "name": "Showroom Bandung",
    "address": null,
    "city": "Bandung",
    "province": "Jawa Barat",
    "postal_code": null,
    "latitude": null,
    "longitude": null,
    "google_maps": null,
    "phone": null,
    "email": null,
    "image_url": "https://pub-xxx.r2.dev/branches/550e8400-e29b-41d4-a716-446655440000.jpg",
    "is_active": true,
    "created_at": "2026-07-18 01:15:04",
    "updated_at": "2026-07-18 01:15:04",
    "deleted_at": null
  }
}
```

> `image_url` bernilai `null` jika tidak ada gambar.

---

## 2. Update Branch

**`PUT /api/branches/{id}`**

### Penting
- Gunakan `POST` dengan `_method=PUT` jika framework FE tidak support `PUT` via FormData.
- Semua field bersifat **optional** (hanya kirim field yang ingin diubah).
- Jika ingin **mengganti gambar**, kirim file `image` baru (gambar lama otomatis dihapus dari R2).
- Jika tidak ingin mengubah gambar, **jangan kirim field `image`**.

### Contoh (dengan _method fallback)

```js
const formData = new FormData();
formData.append('_method', 'PUT');     // Laravel method spoofing
formData.append('name', 'Showroom Bandung Updated');
formData.append('phone', '08123456789');
formData.append('image', newFile);     // optional, hanya jika ganti gambar

fetch('/api/branches/uuid-branch', {
  method: 'POST',                      // POST + _method=PUT
  headers: {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
  },
  body: formData,
});
```

### Response (200)

Sama seperti response Create, dengan data terbaru.

---

## 3. Get Detail / List

**`GET /api/branches`** atau **`GET /api/branches/{id}`**

### Response

```json
{
  "success": true,
  "message": "...",
  "data": [
    {
      "id": "uuid-branch",
      "code": "BDG-01",
      "name": "Showroom Bandung",
      "image_url": "https://pub-xxx.r2.dev/branches/550e8400-e29b-41d4-a716-446655440000.jpg",
      ...
    }
  ]
}
```

> Tampilkan gambar dari `image_url`. Jika `null`, gunakan placeholder/default image di FE.

---

## 4. Delete Branch

**`DELETE /api/branches/{id}`**

Gambar di R2 otomatis dihapus bersamaan dengan delete branch. Response 200 + `data: null`.

---

## 5. Handling Error Upload

### File terlalu besar (> 5MB)

```json
{
  "success": false,
  "message": "The image field must not be greater than 5120 kilobytes.",
  "errors": {
    "image": ["The image field must not be greater than 5120 kilobytes."]
  }
}
```

### Format file tidak didukung

```json
{
  "success": false,
  "message": "The image field must be a file of type: jpeg, png, jpg, webp.",
  "errors": {
    "image": ["The image field must be a file of type: jpeg, png, jpg, webp."]
  }
}
```

---

## 6. Catatan FE

| Poin | Detail |
|------|--------|
| **Endpoint** | `POST /api/branches` (create), `PUT /api/branches/{id}` (update) |
| **Encode** | `multipart/form-data` (wajib untuk upload file) |
| **Method spoofing** | Jika FE tidak support `PUT` via FormData, gunakan `POST` + `_method=PUT` |
| **Max size** | 5 MB (5120 KB) — validasi ada di frontend sebaiknya cek sebelum upload |
| **Format** | `jpeg`, `png`, `jpg`, `webp` |
| **Tampilkan gambar** | dari field `image_url` — jika `null` kasih placeholder |
| **Hapus gambar** | Tidak ada endpoint khusus. Delete branch akan otomatis hapus gambar dari R2 |
