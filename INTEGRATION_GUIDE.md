# Frontend & Backend Integration Guide

## Setup Instructions

### 1. Konfigurasi Environment Frontend
Di file `.env.local` frontend:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 2. Pastikan Backend Running
Backend harus berjalan di `http://localhost:8000` dengan database yang sudah tersetup.

```bash
cd BE-Showroom
php artisan serve
```

### 3. Setup Database Backend
Jika belum pernah setup, jalankan:
```bash
php artisan migrate:fresh --seed
```

Ini akan membuat user demo:
- **Email**: admin@showroom.com (atau sesuai dengan seeder)
- **Password**: password123 (atau sesuai dengan seeder)

### 4. Jalankan Frontend
```bash
cd FE-Showroom
npm run dev
```

Frontend akan berjalan di `http://localhost:3001`

## Fitur yang Sudah Terintegrasi

### 1. Authentication (Login/Logout)
- **Endpoint Backend**: `POST /api/login`
- **Features**:
  - Login dengan email dan password dari database
  - Token JWT disimpan di localStorage
  - Auto redirect ke dashboard jika sudah login
  - Protected routes - user yang belum login akan diredirect ke login page
  - Logout membuat request ke backend untuk invalidate token

### 2. User Management
- **Endpoint Backend**: `GET/POST/PUT/DELETE /api/users`
- **Features**:
  - List users dari database dengan pagination
  - Search user by name atau email
  - Create user baru (klik "Add User")
  - Update user (klik edit icon)
  - Delete user (klik delete icon dengan konfirmasi)
  - Status indicator (Active/Inactive)
  - Refresh button untuk reload data

## File yang Dibuat/Dimodifikasi

### New Files:
- `src/lib/api.ts` - API Client untuk semua request HTTP
- `src/hooks/useUsers.ts` - React Hook untuk user management
- `src/components/tables/UserTable.tsx` - User table component yang fetch dari API
- `.env.local` - Environment configuration

### Modified Files:
- `src/context/AuthContext.tsx` - Updated untuk call backend login API
- `src/app/(admin)/layout.tsx` - Protected routes dengan ProtectedRoute component
- `src/components/header/UserDropdown.tsx` - Updated logout handler ke async
- `src/app/(admin)/user-management/user/page.tsx` - Updated untuk gunakan UserTable baru

## API Endpoints yang Digunakan

### Authentication
```
POST /api/login
Body: { email: string, password: string }
Response: {
  success: boolean,
  message: string,
  data: {
    access_token: string,
    token_type: "Bearer",
    expires_in: number,
    user: {
      id: number,
      name: string,
      email: string,
      roles: string[]
    }
  }
}
```

```
POST /api/logout
Headers: Authorization: Bearer <token>
```

```
GET /api/me
Headers: Authorization: Bearer <token>
```

### User Management
```
GET /api/users?page=1&per_page=10
Headers: Authorization: Bearer <token>

POST /api/users
Headers: Authorization: Bearer <token>
Body: { name: string, email: string, password: string }

GET /api/users/{id}
Headers: Authorization: Bearer <token>

PUT /api/users/{id}
Headers: Authorization: Bearer <token>
Body: { name?: string, email?: string, password?: string, is_active?: boolean }

DELETE /api/users/{id}
Headers: Authorization: Bearer <token>
```

## Troubleshooting

### 1. CORS Error
Jika ada CORS error, pastikan backend sudah setup CORS middleware. Di `config/cors.php`:
```php
'allowed_origins' => ['http://localhost:3001', 'localhost:3001'],
```

### 2. Login Error
- Pastikan database sudah terisi dengan user data
- Check backend console untuk error messages
- Verify email dan password di database

### 3. Protected Routes Error
- Jika user tidak bisa akses admin pages, pastikan sudah login dulu
- Token harus valid dan belum expired
- Check localStorage di dev tools untuk verify token tersimpan

### 4. User List Kosong
- Pastikan sudah login dengan akun yang punya permission "list-user"
- Check backend console untuk error messages
- Pastikan user di database sudah ada

## Demo Credentials

Gunakan credentials dari database. Default dari migration:
```
Email: admin@showroom.com
Password: password123
```

Atau sesuaikan dengan data di backend database.
