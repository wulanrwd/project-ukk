# 🤝 Panduan Kerja Kelompok - Project SIGMA

Halo tim! Panduan ini dibuat supaya kita semua punya pemahaman yang sama tentang bagaimana aplikasi SIGMA ini bekerja dan bagaimana cara kita ngoding bareng.

---

## 📂 1. Di mana Kita Naruh Kode?

Project kita dibagi jadi dua folder utama:

1.  **`sigma-backend/` (Laravel):**
    *   Tempat naruh database, API, dan logika (misal: ganti status laporan, validasi login).
    *   **Folder penting:** `app/Http/Controllers` (logika bisnis) dan `routes/api.php` (daftar alamat API).
2.  **`sigma-frontend/` (React + Vite):**
    *   Tempat naruh tampilan, CSS, dan interaksi user.
    *   **Folder penting:** `src/pages` (halaman web) dan `src/components` (elemen kecil kayak tombol atau navbar yang dipake di banyak tempat).

---

## 🏃 2. Cara Menjalankan Project (Local)

Biarkan dua terminal terbuka:

1.  **Terminal 1 (Backend):**
    ```bash
    cd sigma-backend
    php artisan serve
    ```
2.  **Terminal 2 (Frontend):**
    ```bash
    cd sigma-frontend
    npm run dev
    ```

Pastikan XAMPP (Apache & MySQL) sudah nyala ya!

---

## 🔄 3. Alur Kerjanya Gimana Sih? (Data Flow)

Kalau kita mau bikin fitur baru (misal: "Bikin Laporan"), alurnya gini:

1.  **UI (Frontend):** Kita bikin form di `src/pages/BuatLaporan.jsx`.
2.  **Kirim Data:** Pake `api.post('/laporan', data)` di React buat ngirim data ke Laravel.
3.  **Terima Data (Backend):** Laravel nerima data itu di `api.php`, lalu diterusin ke `LaporanController`.
4.  **Simpan:** Laravel simpan ke Database MySQL.
5.  **Balik Lagi:** Laravel ngirim respon "Berhasil!". React nerima itu dan nampilin notifikasi ke user.

---

## 🛠️ 4. Aturan Ngoding Kita (Standards)

Supaya kodenya rapi dan gak bentrok, ikuti cara ini:

*   **Komponen:** Kalau ada elemen UI yang dipake lebih dari satu kali, masukin ke `src/components`.
*   **API Call:** Jangan langsung pake `axios.get`. Kita sudah punya file `src/services/api.js` (atau folder `src/api`). Gunakan itu supaya kalau URL server ganti, kita cuma perlu ubah satu file.
*   **Notifikasi:** Kita pake sistem *polling* (nge-cek tiap beberapa detik) buat notifikasi laporan baru. Liat contohnya di `AdminNotificationBell.jsx`.
*   **Styling:** Kita pake **Tailwind CSS**. Jadi usahain jangan bikin file CSS baru manual kalau bisa pake class Tailwind (kayak `flex`, `p-4`, `bg-red-500`).

---

## ❓ Kalau Mau Nambah Fitur Baru?

1.  Tanya dulu: "Fitur ini butuh data baru dari database nggak?"
2.  Kalau iya: Bikin **Migration** dan **Model** di Laravel.
3.  Bikin **API Route** dan **Controller** di Laravel buat akses datanya.
4.  Terakhir, bikin halaman/komponennya di **React** buat nampilin datanya.

---

> [!IMPORTANT]
> Jangan lupa selalu `git pull` sebelum mulai kerja supaya nggak kena *conflict* sama kerjaan temen yang lain!

> [!TIP]
> Kalau ada error di frontend (React), cek **Inspect Element -> Console**. Kalau error di backend (Laravel), cek **Postman** atau file `storage/logs/laravel.log`.
