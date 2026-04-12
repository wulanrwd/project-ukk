# Deskripsi Lengkap Fitur & Halaman Aplikasi SIGMA
**SIGMA — Sistem Informasi Gangguan dan Masalah**

---

## Gambaran Umum

SIGMA adalah sebuah aplikasi web berbasis sekolah yang dirancang untuk mengelola dan memproses laporan/pengaduan dari siswa dan guru secara terstruktur dan digital. Aplikasi ini memiliki dua sisi utama: **sisi pengguna (siswa/guru)** dan **sisi administrator (staf sekolah)**. Seluruh proses mulai dari pendaftaran akun, verifikasi identitas, pengajuan laporan, hingga penanganan oleh admin dapat dilakukan di dalam satu sistem terpadu.

---

## HALAMAN PUBLIK (Tanpa Login)

### 1. Landing Page (`/`)
Halaman pembuka aplikasi SIGMA yang ditampilkan kepada siapa pun yang mengakses situs untuk pertama kali (tanpa perlu login). Halaman ini berfungsi sebagai wajah utama dari aplikasi dan berisi:
- **Hero Section**: Judul besar aplikasi SIGMA beserta tagline dan deskripsi singkat tentang tujuan sistem.
- **Tombol Aksi**: Terdapat dua tombol utama, yaitu "Mulai Sekarang" (mengarah ke halaman Login) dan "Pelajari Lebih Lanjut" (mengarah ke bagian bawah halaman).
- **Fitur Unggulan**: Penjelasan visual tentang keunggulan dan fitur-fitur utama SIGMA.
- **Tampilan**: Desain modern dengan warna merah gradasi yang menjadi identitas visual aplikasi.

---

### 2. Halaman Login (`/login`)
Halaman autentikasi untuk masuk ke dalam sistem. Siapapun yang sudah memiliki akun (siswa, guru, maupun admin) menggunakan halaman ini untuk melakukan login. Fitur yang tersedia:
- **Form Login**: Terdiri dari dua input, yaitu kolom **Username** dan kolom **Password** (dilengkapi tombol tampilkan/sembunyikan password).
- **Autentikasi Berbasis Peran**: Setelah login berhasil, sistem secara otomatis mendeteksi peran pengguna (siswa, guru, atau admin) dan mengarahkannya ke dashboard yang sesuai.
- **Keamanan**: Menggunakan token-based authentication (Laravel Sanctum). Token disimpan di `localStorage` browser.
- **Tautan Daftar**: Terdapat tautan "Daftar di sini" bagi yang belum memiliki akun.
- **Desain**: Tampilan dua kolom — sisi kiri merupakan ilustrasi/branding SIGMA dengan gradasi warna merah-ungu, sisi kanan merupakan kartu form login dengan sudut membulat.

---

### 3. Halaman Daftar (`/register`)
Halaman pendaftaran akun baru untuk siswa atau guru yang ingin bergabung ke sistem SIGMA. Fitur yang tersedia:
- **Form Registrasi**: Berisi kolom Nama Lengkap, Username, Email (opsional), Kata Sandi, dan pilihan Peran (Siswa/Guru).
- **Validasi Real-time**: Sistem memberikan umpan balik langsung jika data yang diisi tidak valid (misalnya, username sudah terpakai atau kata sandi terlalu pendek).
- **Status Awal Akun**: Setelah mendaftar, akun akan berstatus **"Menunggu Verifikasi"** dan tidak dapat langsung digunakan untuk membuat laporan hingga diverifikasi oleh admin.
- **Desain**: Konsisten dengan halaman Login, menggunakan tata letak dua kolom dengan kartu form yang sama.

---

## HALAMAN PENGGUNA (Siswa & Guru)

Setelah login, pengguna (siswa/guru) akan diarahkan ke area dashboard pengguna dengan tampilan **sidebar navigasi** yang berisi menu: Beranda, Buat Pengajuan, Status & Tanggapan, dan Profil Saya. Di bagian atas konten juga terdapat **ikon lonceng notifikasi** yang memberitahu pengguna tentang perkembangan laporan atau status verifikasi akun mereka.

---

### 4. Beranda Pengguna (`/dashboard`)
Halaman utama yang pertama kali muncul setelah siswa/guru berhasil login. Halaman ini berfungsi sebagai ringkasan aktivitas pengguna.
- **Kartu Sambutan**: Menampilkan salam dengan nama pengguna yang sedang login.
- **Kartu Statistik Pribadi**: Menampilkan dua angka penting secara langsung:
  - **Jumlah Total Laporan** yang pernah diajukan oleh pengguna tersebut.
  - **Jumlah Laporan Selesai** yang sudah dituntaskan oleh admin.
- **Daftar Laporan Terbaru**: Menampilkan maksimal 3 laporan terakhir yang diajukan oleh pengguna dalam bentuk kartu mini. Setiap kartu menampilkan judul laporan, kategori, tanggal pengajuan, dan status (badge warna). Terdapat pula tautan untuk melihat detail laporan tersebut.
- **Tombol Aksi**: Tautan "Lihat Semua" yang mengarahkan ke halaman Status & Tanggapan.

---

### 5. Buat Pengajuan (`/dashboard/buat-pengajuan`)
Halaman untuk membuat dan mengirimkan laporan/pengaduan baru ke sistem. Ini adalah fitur inti dari sisi pengguna.
- **Validasi Status Akun**: Jika akun pengguna **belum diverifikasi** oleh admin, sistem akan menampilkan pesan informasi yang memberitahu bahwa mereka belum bisa membuat laporan sebelum akun terverifikasi. Pengguna tidak akan diarahkan ke halaman kosong.
- **Form Pengajuan**: Untuk pengguna yang sudah terverifikasi, form berisi:
  - **Judul Laporan**: Kolom teks singkat untuk nama/judul pengaduan.
  - **Kategori Laporan**: Dropdown pilihan kategori yang tersedia di sekolah, seperti: Fasilitas, Keamanan, Kebersihan, Bullying, IT/Teknologi, Organisasi, dan Lainnya.
  - **Deskripsi**: Area teks panjang untuk menjelaskan isi laporan secara detail.
  - **Upload Foto Bukti**: Pengguna dapat melampirkan foto sebagai bukti laporan. **Maksimal 3 foto** yang bisa diunggah. Foto yang sudah dipilih dapat di-preview dan dihapus sebelum dikirim.
  - **Opsi Anonim**: Terdapat pilihan centang (checkbox) "Kirim sebagai Anonim". Jika diaktifkan, nama pengguna tidak akan ditampilkan kepada admin dan laporan akan muncul sebagai "Anonim".
- **Tombol Kirim**: Laporan akan dikirim ke database dan siap diproses oleh admin yang berwenang.

---

### 6. Status & Tanggapan (`/dashboard/status-tanggapan`)
Halaman untuk memantau semua laporan yang pernah diajukan oleh pengguna, beserta status terkini dan tanggapan dari admin.
- **Filter Status**: Terdapat tombol filter berupa "pil" untuk menyaring laporan berdasarkan status: Semua, Baru, Diproses, Selesai, dan Ditolak.
- **Kolom Pencarian**: Fitur search bar untuk mencari laporan berdasarkan judul, kategori, atau ID laporan.
- **Tabel Laporan**: Menampilkan daftar semua laporan pengguna tersebut dengan kolom:
  - Judul Laporan
  - Kategori
  - Tanggal Pengajuan
  - Status (dengan badge warna yang berbeda untuk setiap status)
  - Tombol aksi untuk melihat detail laporan
- **Status Laporan**:
  - 🔵 **Baru (Pending)**: Laporan baru masuk, belum diproses.
  - 🟡 **Diproses (In Progress)**: Laporan sedang ditangani oleh admin.
  - 🟢 **Selesai (Resolved)**: Laporan sudah selesai ditangani.
  - 🔴 **Ditolak (Rejected)**: Laporan ditolak oleh admin dengan alasan tertentu.

---

### 7. Halaman Detail Laporan (`/dashboard/reports/:id`)
Halaman yang menampilkan detail lengkap dari sebuah laporan ketika pengguna menekan tombol "Lihat" dari tabel Status & Tanggapan atau kartu di Beranda.
- **Informasi Laporan**: Menampilkan semua detail: judul, kategori, deskripsi lengkap, tanggal pengajuan, dan status terkini.
- **Galeri Foto Bukti (Carousel)**: Jika laporan memiliki foto yang dilampirkan, foto-foto tersebut ditampilkan dalam format carousel yang bisa di-klik untuk memperbesar (lightbox preview). Jika ada lebih dari satu foto, terdapat tombol navigasi kiri/kanan dan thumbnail kecil di bawah.
- **Kolom Tanggapan Admin**: Menampilkan pesan tanggapan/respon yang diberikan oleh admin saat memproses laporan tersebut.

---

### 8. Profil Saya (`/dashboard/profil`)
Halaman untuk melihat dan mengelola data profil pengguna yang sedang login.
- **Foto Profil**: Menampilkan foto profil pengguna (inisial nama jika belum diunggah). Pengguna dapat mengklik foto untuk mengunggah atau mengganti foto profil (maksimal 2MB).
- **Informasi Akun**: Menampilkan nama lengkap, username, email, dan peran (Siswa/Guru).
- **Badge Status Verifikasi**: Di sebelah nama, muncul badge yang menunjukkan status akun (Menunggu Verifikasi, Terverifikasi, atau Ditolak/Revisi).
- **Statistik Pribadi**: Menampilkan ringkasan:
  - Jumlah total laporan
  - Email
  - Jumlah laporan selesai
- **Informasi Tambahan (khusus Siswa)**: Menampilkan Kelas dan Jurusan.
- **Informasi Tambahan (khusus Guru)**: Menampilkan peran guru yang aktif (Wali Kelas dan/atau Guru Mapel), kelas yang diampu, dan mata pelajaran yang diajar.
- **Laporan Terbaru**: Daftar singkat laporan terakhir yang diajukan.
- **Tombol Edit Profil**: Membuka modal pop-up untuk mengedit data profil (nama, username, email, kata sandi, dan data tambahan sesuai peran). Pada modal ini juga terdapat tampilan pesan error jika ada data yang gagal divalidasi.
- **Tombol Keluar**: Untuk logout dari sistem.

---

## HALAMAN ADMIN

Setelah login sebagai admin, sistem mengarahkan ke area admin dengan **sidebar navigasi** yang berisi: Dashboard, Pengajuan Masuk, Statistik, Riwayat Laporan, Verifikasi Pengguna, Kelola User, dan Pengaturan. Di bagian header terdapat **search bar** (untuk mencari laporan) dan **ikon notifikasi** khusus admin.

Admin memiliki beberapa jenis peran (role) yang menentukan kategori laporan yang bisa mereka kelola:
- **Admin (Super Admin)**: Akses penuh ke seluruh fitur.
- **Tatib (Tata Tertib)**: Mengelola laporan kategori Keamanan & Bullying.
- **BK (Bimbingan Konseling)**: Mengelola laporan kategori terkait BK.
- **Sarpras (Sarana Prasarana)**: Mengelola laporan kategori Fasilitas & Kebersihan.
- **OSIS**: Mengelola laporan kategori Organisasi.

---

### 9. Dashboard Admin (`/admin`)
Halaman ringkasan utama yang memberikan gambaran besar kondisi seluruh laporan di sistem.
- **Filter Periode**: Tombol filter di pojok kanan atas untuk memilih rentang waktu data yang ditampilkan: Semua, Hari Ini, 7 Hari, 30 Hari, dan 6 Bulan. Data akan diperbarui secara otomatis setiap 30 detik.
- **4 Kartu Statistik Utama**:
  1. **Laporan Baru**: Jumlah laporan yang berstatus "Baru/Pending".
  2. **Dalam Proses**: Jumlah laporan yang sedang ditangani.
  3. **Laporan Selesai**: Jumlah laporan yang telah tuntas.
  4. **Pengguna Aktif**: Jumlah pengguna (siswa/guru) yang terdaftar.
- **Grafik Batang (Bar Chart)**: Visualisasi jumlah laporan per kategori (Fasilitas, Bullying, Keamanan, Kebersihan, IT, Organisasi, dll.).
- **Grafik Lingkaran (Pie Chart)**: Visualisasi distribusi proporsi dari setiap kategori laporan.
- **Tabel Laporan Terbaru**: Menampilkan daftar laporan terbaru dengan kolom ID, Judul, Kategori, Pelapor, Tanggal, Status, dan tombol Lihat Detail.

---

### 10. Pengajuan Masuk (`/admin/pengajuan`)
Halaman untuk melihat dan memproses laporan yang berstatus **Baru** atau **Dalam Proses**. Ini adalah halaman kerja utama bagi admin.
- **Daftar Laporan Aktif**: Menampilkan semua laporan yang belum selesai dalam bentuk tabel.
- **Filter Kategori**: Admin dapat menyaring laporan berdasarkan kategori (disesuaikan dengan peran admin yang login).
- **Tombol Lihat Detail**: Membuka modal pop-up yang menampilkan detail lengkap laporan, termasuk deskripsi dan foto-foto bukti dalam format carousel (bisa diperbesar/lightbox).
- **Tombol Proses Laporan**: Membuka modal untuk mengubah status dan mengirimkan tanggapan:
  - Pilihan status: Baru → Diproses → Selesai / Ditolak.
  - Kolom teks untuk menulis **tanggapan/respons** kepada pelapor.
  - Setelah disimpan, pengguna pelapor akan otomatis menerima **notifikasi** bahwa status laporannya telah berubah.

---

### 11. Statistik (`/admin/statistik`)
Halaman analitik yang lebih mendalam dibandingkan Dashboard, khusus menampilkan data statistik laporan secara visual.
- **Filter Periode**: Sama seperti dashboard, dapat difilter berdasarkan rentang waktu (Semua, Hari Ini, 7 Hari, 30 Hari, 6 Bulan).
- **Kartu Ringkasan**: Menampilkan angka-angka kunci, termasuk **Rata-rata waktu penyelesaian** (dalam satuan hari, dihitung dari selisih waktu laporan dibuat hingga diselesaikan).
- **Grafik Tren**: Visualisasi tren permintaan laporan yang masuk.
- **Grafik per Kategori**: Perbandingan jumlah laporan antar kategori.

---

### 12. Riwayat Laporan (`/admin/riwayat`)
Halaman arsip yang menampilkan **semua laporan** dari semua status (termasuk yang sudah selesai dan ditolak). Berbeda dengan Pengajuan Masuk yang hanya menampilkan laporan aktif.
- **Tabel Komprehensif**: Semua laporan tampil dalam tabel dengan informasi lengkap.
- **Filter & Pencarian**: Admin dapat mencari laporan berdasarkan judul atau menggunakan filter status.
- **Akses Detail**: Setiap baris tabel memiliki tombol untuk melihat detail laporan.

---

### 13. Verifikasi Pengguna (`/admin/verifikasi`)
Halaman untuk admin mengelola permintaan verifikasi identitas dari siswa dan guru yang baru mendaftar atau memperbarui profil mereka. Laporan tidak bisa dibuat sebelum akun terverifikasi.
- **Daftar Pengguna Menunggu Verifikasi**: Menampilkan semua akun yang berstatus "Pending" (menunggu diverifikasi) dalam bentuk tabel.
- **Tombol Lihat Profil**: Membuka modal pop-up yang menampilkan profil lengkap pengguna terkait, termasuk:
  - Nama lengkap, Username, Email.
  - Foto profil (bisa diperbesar/preview seperti WhatsApp).
  - Data khusus siswa (Kelas, Jurusan) atau data guru (Peran, Kelas Diampu, Mata Pelajaran).
- **Tombol Verifikasi**: Menyetujui akun pengguna. Pengguna tersebut secara otomatis akan menerima **notifikasi** bahwa akun mereka telah berhasil diverifikasi.
- **Tombol Tolak + Alasan**: Menolak permohonan verifikasi. Admin dapat menuliskan alasan penolakan, dan pengguna akan menerima **notifikasi** penolakan beserta alasannya.

---

### 14. Kelola User (`/admin/kelola-user`)
Halaman manajemen pengguna secara keseluruhan, khusus untuk **Super Admin**.
- **Daftar Semua Pengguna**: Menampilkan semua akun yang terdaftar di sistem (baik yang sudah maupun belum terverifikasi).
- **Informasi Pengguna**: Setiap baris menampilkan nama, username, peran, dan status akun.
- **Tombol Lihat Profil**: Sama seperti di halaman Verifikasi, admin dapat melihat profil lengkap beserta foto profil setiap pengguna.
- **Manajemen Akun**: Fitur hapus atau ubah status pengguna secara langsung.

---

### 15. Pengaturan (`/admin/pengaturan`)
Halaman untuk mengelola pengaturan akun admin yang sedang login.
- **Edit Profil Admin**: Admin dapat mengubah nama dan informasi akun mereka sendiri.
- **Ganti Kata Sandi**: Fitur untuk memperbarui kata sandi akun admin.
- **Foto Profil Admin**: Admin dapat melihat dan mengganti foto profil mereka.

---

## SISTEM NOTIFIKASI

Terdapat di seluruh aplikasi (baik sisi user maupun admin) berupa **ikon lonceng (🔔)** di bagian header. Notifikasi dihasilkan secara otomatis oleh sistem untuk kejadian-kejadian berikut:

- **Untuk Pengguna (Siswa/Guru)**:
  - Notifikasi bahwa **akun berhasil diverifikasi** oleh admin.
  - Notifikasi bahwa **akun ditolak** beserta alasan penolakan dari admin.
  - Notifikasi bahwa **status laporan berubah** (misalnya: laporan Anda sedang diproses / sudah selesai).
  - Notifikasi ketika admin memberikan **tanggapan/respons** pada laporan.

- **Untuk Admin**:
  - Notifikasi ketika ada **laporan baru** yang masuk dari pengguna.
  - Notifikasi lainnya terkait aktivitas sistem.

Semua notifikasi yang belum dibaca ditandai dengan **badge merah** di ikon lonceng. Setelah diklik, daftar notifikasi akan muncul dan dapat ditandai sebagai sudah dibaca.

---

## RINGKASAN HALAMAN

| Halaman | URL | Aksesible Oleh |
|---|---|---|
| Landing Page | `/` | Publik |
| Login | `/login` | Publik |
| Daftar | `/register` | Publik |
| Beranda | `/dashboard` | Siswa, Guru |
| Buat Pengajuan | `/dashboard/buat-pengajuan` | Siswa, Guru (terverifikasi) |
| Status & Tanggapan | `/dashboard/status-tanggapan` | Siswa, Guru |
| Detail Laporan (User) | `/dashboard/reports/:id` | Siswa, Guru |
| Profil Saya | `/dashboard/profil` | Siswa, Guru |
| Dashboard Admin | `/admin` | Admin, Tatib, BK, Sarpras, OSIS |
| Pengajuan Masuk | `/admin/pengajuan` | Admin, Tatib, BK, Sarpras, OSIS |
| Statistik | `/admin/statistik` | Admin, Tatib, BK, Sarpras, OSIS |
| Riwayat Laporan | `/admin/riwayat` | Admin, Tatib, BK, Sarpras, OSIS |
| Verifikasi Pengguna | `/admin/verifikasi` | Admin (Super Admin) |
| Kelola User | `/admin/kelola-user` | Admin (Super Admin) |
| Pengaturan | `/admin/pengaturan` | Admin, Tatib, BK, Sarpras, OSIS |
| Detail Laporan (Admin) | `/admin/reports/:id` | Admin, Tatib, BK, Sarpras, OSIS |
