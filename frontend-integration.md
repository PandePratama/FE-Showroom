# Frontend Integration Guide — BE-Showroom

## 1. Overview

Backend API sudah siap untuk integrasi frontend. Endpoint tersedia untuk auth, user management, role & permission management, dan branch management.

### Base URL

```
http://localhost:8000/api/v1
```

### Response Format

Semua response menggunakan format standar:

```json
// Success
{
  "success": true,
  "message": "...",
  "data": { ... }
}

// Error
{
  "success": false,
  "message": "...",
  "errors": { ... }    // optional, untuk validation errors
}

// Unauthenticated
{
  "success": false,
  "message": "Unauthenticated",
  "data": null
}
```

---

## 2. Authentication

Backend menggunakan **JWT token** yang disimpan di **HTTP-only cookie** (dinamai `jwt_token`). Frontend **tidak perlu** menyimpan token di JavaScript — browser akan mengirim cookie secara otomatis pada setiap request.

### 2.1 Cookie Config

| Parameter | Value |
|-----------|-------|
| Nama | `jwt_token` |
| HttpOnly | `true` (tidak bisa dibaca JS) |
| SameSite | `lax` |
| Secure | `true` (hanya di production) |
| Path | `/` |

### 2.2 CORS

CORS sudah dikonfigurasi untuk `api/*` dengan `allowed_origins: *`. Namun **`supports_credentials: false`** saat ini. Jika frontend dan backend berbeda origin, frontend harus:

1. Set `withCredentials: true` (axios) atau `credentials: 'include'` (fetch) pada setiap request
2. **Update CORS** di `bootstrap/app.php` jika perlu credentials:

```php
// bootstrap/app.php
->withMiddleware(function (Middleware $middleware) {
    $middleware->api(prepend: [
        \App\Http\Middleware\ForceJsonMiddleware::class,
        \App\Http\Middleware\JwtCookieMiddleware::class,
    ]);
    // ...
    $middleware->statefulApi();
})
```

Atau jika menggunakan cors config terpisah, pastikan `supports_credentials` di-set `true` untuk production.

### 2.3 Auth Flow

```mermaid
sequenceDiagram
    participant F as Frontend
    participant B as Backend API

    F->>B: POST /auth/login { email, password }
    B-->>F: 200 { success, data: { user } } + Set-Cookie: jwt_token=...

    Note over F,B: Browser otomatis menyimpan cookie

    F->>B: GET /auth/me (cookie otomatis terkirim)
    B-->>F: 200 { success, data: { user, roles, permissions } }

    F->>B: POST /auth/refresh (cookie otomatis terkirim)
    B-->>F: 200 { success, data: { expires_in } } + Set-Cookie: jwt_token=... (baru)

    F->>B: POST /auth/logout (cookie otomatis terkirim)
    B-->>F: 200 { success } + Set-Cookie: jwt_token=; expires=...
```

### 2.4 Endpoints Auth

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/auth/login` | ❌ | Login, mengembalikan cookie |
| POST | `/auth/logout` | ✅ | Logout, menghapus cookie |
| POST | `/auth/refresh` | ✅ | Refresh token, memperbarui cookie |
| GET | `/auth/me` | ✅ | Mendapatkan data user saat ini |

**Login Request:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Super Administrator",
      "email": "admin@example.com",
      "roles": ["Super Admin"]
    }
  }
}
```

**Me Response:**
```json
{
  "success": true,
  "message": "User information",
  "data": {
    "id": "uuid-...",
    "name": "Super Administrator",
    "email": "admin@example.com",
    "roles": ["Super Admin"],
    "permissions": ["users.list", "users.create", "..."]
  }
}
```

---

## 3. API Endpoints Lengkap

### 3.1 User Management

| Method | Endpoint | Permission | Deskripsi |
|--------|----------|------------|-----------|
| GET | `/users` | `list-user` | List users (with pagination) |
| POST | `/users` | `create-user` | Create user |
| GET | `/users/{uuid}` | `view-user` | Detail user |
| PUT | `/users/{uuid}` | `edit-user` | Update user |
| DELETE | `/users/{uuid}` | `delete-user` | Delete user (soft) |
| POST | `/users/{uuid}/roles` | `delete-user` | Assign roles ke user |

**Query params untuk GET /users:**
| Parameter | Type | Keterangan |
|-----------|------|------------|
| `per_page` | int | Jumlah per halaman (default: 10) |
| `page` | int | Halaman |
| `search` | string | Pencarian nama/email |
| `sort_by` | string | Kolom sorting (default: created_at) |
| `sort_order` | string | `asc` / `desc` (default: desc) |
| `status` | string | `active` / `inactive` |

**Response GET /users:**
```json
{
  "success": true,
  "message": "User list retrieved successfully",
  "data": [
    {
      "id": "uuid-...",
      "name": "Super Administrator",
      "email": "admin@example.com",
      "is_active": true,
      "roles": ["Super Admin"],
      "created_at": "2026-07-06T12:00:00.000000Z"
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

### 3.2 Role Management

| Method | Endpoint | Permission | Deskripsi |
|--------|----------|------------|-----------|
| GET | `/roles` | `roles.read` | List roles |
| POST | `/roles` | `roles.manage` | Create role |
| GET | `/roles/{uuid}` | `roles.read` | Detail role (with permissions) |
| PUT | `/roles/{uuid}` | `roles.manage` | Update role |
| DELETE | `/roles/{uuid}` | `roles.manage` | Delete role |

### 3.3 Permission Management

| Method | Endpoint | Permission | Deskripsi |
|--------|----------|------------|-----------|
| GET | `/permissions` | `permissions.read` | List permissions |
| POST | `/permissions` | `permissions.manage` | Create permission |
| PUT | `/permissions/{uuid}` | `permissions.manage` | Update permission |
| DELETE | `/permissions/{uuid}` | `permissions.manage` | Delete permission |

### 3.4 Branch Management

| Method | Endpoint | Permission | Deskripsi |
|--------|----------|------------|-----------|
| GET | `/branches` | — | List branches |
| POST | `/branches` | — | Create branch |
| GET | `/branches/{uuid}` | — | Detail branch |
| PUT | `/branches/{uuid}` | — | Update branch |
| DELETE | `/branches/{uuid}` | — | Delete branch |
| POST | `/users/{uuid}/branches` | — | Assign branches ke user |

> **Catatan:** Branch sudah diimplementasi penuh (Model, Controller, Service, Resource).

---

## 4. Fitur Frontend yang Bisa Dimulai

### Prioritas 1 — Auth Module (mandatory)
- [ ] Halaman Login (POST /auth/login)
- [ ] Handle login success → redirect ke dashboard
- [ ] Handle login error (invalid credentials, inactive user)
- [ ] Handle session expired (cookie expired) → redirect ke login
- [ ] Implementasi axios/fetch interceptor untuk CORS credentials

### Prioritas 2 — User Management
- [ ] Halaman list users (GET /users) dengan pagination + search
- [ ] Form create/edit user
- [ ] Assign roles ke user
- [ ] Filter/sort user

### Prioritas 3 — Role & Permission Management
- [ ] Halaman list roles (GET /roles)
- [ ] Form create/edit role + attach permissions
- [ ] Halaman list permissions (read-only biasanya)

### Prioritas 4 — Branch Management
- [ ] Halaman list branches (GET /branches)
- [ ] Form create/edit branch
- [ ] Assign branches ke user (POST /users/{uuid}/branches)

---

## 5. Catatan Penting

### Permission Slug Mapping
Frontend bisa menggunakan slug permission untuk conditional rendering:

```js
const PERMISSIONS = {
  'users.list':     'users.list',
  'users.create':   'users.create',
  'users.view':     'users.view',
  'users.edit':     'users.edit',
  'users.delete':   'users.delete',
  'roles.read':     'roles.read',
  'roles.manage':   'roles.manage',
  'permissions.read': 'permissions.read',
  'permissions.manage': 'permissions.manage',
}
```

### Seeder Default
Setelah `php artisan migrate:fresh --seed`, akan tersedia:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `admin@example.com` | `password` |

### Cookie Note
- Cookie `jwt_token` dikirim otomatis oleh browser untuk setiap request ke domain yang sama.
- Untuk development dengan domain berbeda (e.g. frontend `localhost:3000`, backend `localhost:8000`), pastikan menggunakan proxy di frontend (Vite/Next.js) atau update konfigurasi CORS + credentials.

---

## 6. Perubahan yang Mungkin Diperlukan di Frontend

### 6.1 Axios Setup
```js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  withCredentials: true,       // penting untuk kirim cookie
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // redirect ke login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### 6.2 Fetch Setup
```js
const API_BASE = 'http://localhost:8000/api/v1';

async function apiRequest(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    credentials: 'include',    // penting untuk kirim cookie
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}
```
