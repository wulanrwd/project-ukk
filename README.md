# 🛡️SIGMA (Sistem Informasi Gangguan dan Masalah)
Project UKK untuk sistem pengaduan sekolah menggunakan **Laravel (Backend)** dan **React (Frontend)**.

## 👥Akun untuk Testing
Gunakan akun berikut untuk mencoba fitur-fitur yang ada:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Siswa (Reporter)** | `asep123` | `asep123` |
| **Admin Utama** | `admin` | `admin123` |
| **Petugas Tatib/BK/Sarpras** | `tatib` / `bk` / `sarpras` | `tatib123` / `bk123` / `sarpras123` |

## 🛠️ Cara Setup (Untuk Teman/Kolaborator)
Setelah meng-clone repository ini, silakan ikuti langkah berikut:

### 1. Persiapan Backend (Laravel)
```bash
cd sigma-backend
composer install
cp .env.example .env
php artisan key:generate
# Sesuaikan pengaturan database di .env, lalu jalankan:
php artisan migrate --seed
php artisan serve
