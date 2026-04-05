# 🚀 Panduan Presentasi Aplikasi SIGMA

Aplikasi **SIGMA (Sistem Informasi Gangguan dan Masalah)** adalah platform manajemen pengaduan sekolah yang dirancang untuk mempermudah pelaporan dan penanganan masalah di lingkungan sekolah secara digital.

---

## 🏗️ 1. Arsitektur Aplikasi (Gambaran Besar)

Aplikasi ini menggunakan arsitektur **Decoupled (Terpisah)**, yang berarti Backend dan Frontend berjalan sebagai dua sistem yang berbeda.

- **Backend (Server-side):** Mengolah data, logika bisnis, dan keamanan.
- **Frontend (Client-side):** Antarmuka yang berinteraksi langsung dengan pengguna.
- **Komunikasi:** Keduanya berkomunikasi melalui **REST API** menggunakan protokol HTTP.

```mermaid
graph LR
    User([Pengguna]) <--> Frontend[Frontend - React + Vite]
    Frontend -- "API Request (JSON)" --> Backend[Backend - Laravel]
    Backend -- "API Response (JSON)" --> Frontend
    Backend <--> DB[(Database - MySQL)]
```

---

## 🛠️ 2. Teknologi yang Digunakan (Tech Stack)

### A. Backend: Laravel 10
Laravel adalah framework PHP yang mengikuti pola **MVC (Model-View-Controller)**. Namun, di aplikasi ini, Laravel bertindak sebagai **API Provider**.
- **Eloquent ORM:** Mempermudah interaksi dengan database menggunakan objek PHP (tidak perlu menulis SQL manual).
- **Laravel Sanctum:** Digunakan untuk sistem autentikasi (Login/Logout) berbasis token.
- **Controllers:** Tempat logika bisnis berada (misalnya: memproses laporan baru, mengubah status laporan).

### B. Frontend: React 19 + Vite
React adalah library JavaScript untuk membangun antarmuka pengguna (UI) yang interaktif.
- **Vite:** Build tool modern yang sangat cepat. Vite menggantikan Webpack untuk proses development yang lebih instan (Hot Module Replacement) dan build produksi yang efisien.
- **React Router (v7):** Mengatur navigasi antar halaman tanpa me-refresh browser (Single Page Application).
- **Axios:** Library untuk melakukan HTTP request (GET, POST, dsb) ke Backend Laravel.
- **Lucide React:** Koleksi icon modern yang konsisten digunakan di seluruh UI.

### C. Desain: Tailwind CSS 4
Tailwind adalah framework CSS berbasis *utility-first*. Kita tidak menulis CSS di file terpisah, melainkan langsung di atribut `className` pada elemen HTML. Ini membuat styling sangat cepat dan responsif.

---

## 📂 3. Struktur Codebase

### **`sigma-backend/`**
- `app/Models/`: Definisi tabel database sebagai objek (User, Laporan, dsb).
- `app/Http/Controllers/`: Logika untuk menangani permintaan masuk.
- `routes/api.php`: Daftar URL (endpoint) API yang bisa diakses oleh frontend.
- `database/migrations/`: Struktur tabel database yang dibuat melalui code.

### **`sigma-frontend/`**
- `src/pages/`: Halaman-halaman utama (Login, Dashboard, Register).
- `src/components/`: Potongan UI yang bisa digunakan berulang kali.
- `src/api/` (atau penggunaan Axios): Tempat mengatur koneksi ke backend.
- `App.jsx`: Root component yang mengatur routing.

---

## 🔄 4. Alur Kerja (Workflow) Data

1. **Input:** Pengguna mengisi form laporan di Frontend (React).
2. **Request:** React mengirim data tersebut lewat Axios ke API Laravel.
3. **Processing:** Laravel menerima data, melakukan validasi, dan menyimpannya ke database MySQL melalui Eloquent.
4. **Response:** Laravel mengirim pesan "Berhasil" kembali ke React.
5. **Update UI:** React menerima respon tersebut dan memperbarui halaman secara otomatis tanpa refresh (SPA).

---

## 💡 Istilah Penting untuk Presentasi

- **SPA (Single Page Application):** Aplikasi yang terasa seperti aplikasi desktop, berpindah halaman sangat cepat karena tidak memuat ulang seluruh halaman.
- **REST API:** Jembatan antara Frontend dan Backend agar bisa saling tukar data.
- **JSON:** Format data yang digunakan saat Frontend dan Backend berkomunikasi.
- **Middleware (Laravel):** Satpam yang mengecek apakah pengguna sudah login sebelum bisa mengakses data tertentu.
- **Hooks (React):** (Seperti `useState`, `useEffect`) Fitur React untuk mengelola state dan siklus hidup komponen.

---

> [!TIP]
> Saat presentasi, fokuslah pada bagaimana teknologi ini membuat aplikasi menjadi **Cepat (Vite)**, **Aman (Sanctum)**, dan **Modern (React + Tailwind)**.
