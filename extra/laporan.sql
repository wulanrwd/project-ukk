-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 01, 2026 at 04:22 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `laporan`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `requires_photo` tinyint(1) NOT NULL DEFAULT 0,
  `handled_by` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `requires_photo`, `handled_by`, `created_at`, `updated_at`) VALUES
(1, 'Fasilitas', 1, 'sarpras', '2026-03-18 01:46:03', '2026-03-18 02:27:06'),
(2, 'Bullying', 0, 'bk', '2026-03-18 01:46:03', '2026-03-18 02:27:06'),
(3, 'Ketertiban', 0, 'tatib', '2026-03-18 01:46:03', '2026-03-18 02:27:07'),
(4, 'Kebersihan', 1, 'sarpras', '2026-03-18 01:46:03', '2026-03-18 02:27:07'),
(5, 'IT / Teknologi', 0, 'it', '2026-03-18 01:46:03', '2026-03-18 01:46:03'),
(6, 'Lainnya', 0, 'admin', '2026-03-18 01:46:03', '2026-03-18 02:27:07'),
(7, 'Organisasi', 0, 'osis', '2026-03-18 02:27:07', '2026-03-18 02:27:07');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `report_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `body` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `report_id`, `user_id`, `body`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'aight we got you gang', '2026-03-18 02:31:38', '2026-03-18 02:31:38'),
(2, 2, 1, 'yo gang youre NOT him, STOP trying to be him man, thats CLEARLY my kisah, my wife, my bini man. Like just wrap it up, she\'s NOT even YOURS. She\'s MINE.', '2026-03-27 10:56:59', '2026-03-27 10:56:59'),
(3, 4, 1, 'oke siap bang', '2026-03-29 20:04:57', '2026-03-29 20:04:57');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2026_03_12_034445_create_categories_table', 1),
(6, '2026_03_12_034446_create_reports_table', 1),
(7, '2026_03_16_052342_create_comments_table', 2),
(8, '2026_03_16_052345_add_title_to_reports_table', 2),
(9, '2026_03_18_000001_add_user_profile_fields', 3);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengaduan`
--

CREATE TABLE `pengaduan` (
  `id_pengaduan` int(11) NOT NULL,
  `tgl_pengaduan` date NOT NULL,
  `no_induk` char(20) NOT NULL,
  `judul_pengaduan` varchar(50) NOT NULL,
  `isi_laporan` varchar(255) NOT NULL,
  `kategori` varchar(50) NOT NULL,
  `foto` varchar(255) NOT NULL,
  `status` enum('proses','selesai') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pengaduan`
--

INSERT INTO `pengaduan` (`id_pengaduan`, `tgl_pengaduan`, `no_induk`, `judul_pengaduan`, `isi_laporan`, `kategori`, `foto`, `status`) VALUES
(1, '2025-09-12', '1', 'fasilitas rusak', 'di kelas c10', 'fasilitas', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(2, 'App\\Models\\User', 1, 'auth_token', 'cbe2b997e594877d26c88379887d1306dd64a730648d1d53d27d24a7e7213593', '[\"*\"]', '2026-03-12 22:38:48', NULL, '2026-03-12 22:26:14', '2026-03-12 22:38:48'),
(5, 'App\\Models\\User', 1, 'auth_token', 'd025698fa6fdab8003b72e4b05ed1ade7667632a703986bcddca5ae52d2fef49', '[\"*\"]', '2026-03-15 22:46:14', NULL, '2026-03-15 22:35:26', '2026-03-15 22:46:14'),
(6, 'App\\Models\\User', 1, 'auth_token', 'f920306a0dfbd7e9c444412501306c3007c113f4a706042345d8789685b65969', '[\"*\"]', '2026-03-16 00:21:28', NULL, '2026-03-15 22:46:26', '2026-03-16 00:21:28'),
(9, 'App\\Models\\User', 1, 'auth_token', 'ebfbcc2d45619d8e3d093fa629ee3753947cc3ce05197bf0836c5f3c8e5c8625', '[\"*\"]', '2026-03-18 01:48:35', NULL, '2026-03-18 01:22:40', '2026-03-18 01:48:35'),
(10, 'App\\Models\\User', 1, 'auth_token', '92cf3b829316a361b8b8c07a26e8c4ecce031ec7ea394e043398ed20e2c8c1db', '[\"*\"]', '2026-03-18 02:29:04', NULL, '2026-03-18 01:36:46', '2026-03-18 02:29:04'),
(11, 'App\\Models\\User', 2, 'auth_token', '6ac9202bfae499543ecef583bc13d1efc00fd23184d195a0e7f719e335e08f88', '[\"*\"]', '2026-03-18 01:51:46', NULL, '2026-03-18 01:51:21', '2026-03-18 01:51:46'),
(15, 'App\\Models\\User', 2, 'auth_token', 'f43813241869bb746cb185f580ce06914cf5493565c5db2f3466545ca47805fe', '[\"*\"]', '2026-03-18 03:37:39', NULL, '2026-03-18 02:31:56', '2026-03-18 03:37:39'),
(17, 'App\\Models\\User', 1, 'auth_token', '4b657e42fb490c68dd2aa2c7268c3388ed282fb32c5e4d107f88ba40b951762b', '[\"*\"]', '2026-03-25 05:02:45', NULL, '2026-03-25 04:58:32', '2026-03-25 05:02:45'),
(21, 'App\\Models\\User', 1, 'auth_token', '65a93f7a9d135f17a3b740865a3e57199b4cb2b356e9425e2465b681a5267341', '[\"*\"]', '2026-03-28 00:50:53', NULL, '2026-03-27 20:33:35', '2026-03-28 00:50:53'),
(22, 'App\\Models\\User', 1, 'auth_token', '7fe6c611c82a9966a1a12d56a29bc882663b29c6144d73f366b7138d9a3405ab', '[\"*\"]', '2026-03-28 23:28:42', NULL, '2026-03-28 18:41:02', '2026-03-28 23:28:42'),
(25, 'App\\Models\\User', 1, 'auth_token', 'a99ae052d5196ac442466b02451e63a2967a061d0130cc5eac2a5ee1e0dc2ab7', '[\"*\"]', '2026-03-29 20:08:15', NULL, '2026-03-29 20:01:44', '2026-03-29 20:08:15'),
(33, 'App\\Models\\User', 1, 'auth_token', '09dbc8a55ab2855deb39f7a7f0ef3ae5ccacb3bafb37488717dee79e37425ee8', '[\"*\"]', '2026-03-30 19:57:07', NULL, '2026-03-30 19:53:34', '2026-03-30 19:57:07');

-- --------------------------------------------------------

--
-- Table structure for table `petugas`
--

CREATE TABLE `petugas` (
  `id_petugas` int(11) NOT NULL,
  `nama_petugas` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `level` enum('admin','petugas') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text NOT NULL,
  `photo_path` varchar(255) DEFAULT NULL,
  `is_anonymous` tinyint(1) NOT NULL DEFAULT 0,
  `status` enum('pending','in_progress','resolved','rejected') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `reports`
--

INSERT INTO `reports` (`id`, `user_id`, `category_id`, `title`, `description`, `photo_path`, `is_anonymous`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 'FATFUCK BROKE MY BENCH', 'THIS FAT CREATURE BROKE MY BENCH, PLS I WANT U TO FIND HIM AND REPORT HIM TO ME, IF U CAN TAKE HIM TO ME IM GONNA GIVE YOU 1000$', 'reports/IGAvK9Wvwd3oaMlYnGFfF0nAE5xPhBBZ2guGvWUH.jpg', 0, 'resolved', '2026-03-18 01:56:36', '2026-03-27 10:54:46'),
(2, 2, 6, 'help me find this woman', 'Yo... idk who the hell is even this woman, but she\'s suddenly flying man, we were in the middle of a traffic, and this japanese looking woman just walked into the side of our car and said \"huh ningen, bakayaro.\" And i was like \"who the hell are u woman, why u talking naruto language shi\" (well i didnt watch naruto enough to understand this woman, so thats kinda on me) and my point is, can you help me find this woman, cuz i think i fell in love with her🌹', 'reports/rHZyZkHVZgA2srLfgykSnWoF1nGEuZKr3rsmJ35y.jpg', 1, 'in_progress', '2026-03-25 04:50:20', '2026-03-27 10:56:59'),
(3, 2, 2, 'i saw this guy tried to rob a homeless person', 'yeah', 'reports/NdF5oi26l6lU3ta1kQUXTx346C06Gm9ypkLfMMOl.jpg', 0, 'pending', '2026-03-27 20:26:31', '2026-03-27 20:26:31'),
(4, 2, 4, 'Kelas C18 kotor', 'Saya melihat kelas C18 yang ditempati oleh kelas XII RPL 2 kotor setelah jam pulang sekolah, aku harap mereka bisa bertanggung jawab atas hal ini.', 'reports/Cj2XeYb2T0vObSETJAnRNpLSZ6yKBHMIQ3eqJrkt.jpg', 0, 'resolved', '2026-03-29 19:32:30', '2026-03-30 18:11:08'),
(5, 2, 6, 'donald trump nyerang kilang minyak sekarpuro', 'Epstein Fuck Diddy', 'reports/peHBCbLpx1AlkH6FJzeTxf4huTyiFqj5V9rhKpY2.jpg', 1, 'rejected', '2026-03-30 17:57:57', '2026-03-30 18:09:43'),
(6, 2, 3, 'asep ketertiban', 'asep ketertiban', 'reports/oPj1AmXkXpQ4GEwLn8hruVqPvcLTyujzVxI6edwE.jpg', 1, 'pending', '2026-03-30 18:16:00', '2026-03-30 18:16:00');

-- --------------------------------------------------------

--
-- Table structure for table `tanggapan`
--

CREATE TABLE `tanggapan` (
  `id_tanggapan` int(11) NOT NULL,
  `id_pengaduan` int(11) NOT NULL,
  `tgl_tanggapan` date NOT NULL,
  `tanggapan` text NOT NULL,
  `id_petugas` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `no_induk` int(20) NOT NULL,
  `nama` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`no_induk`, `nama`, `username`, `password`) VALUES
(1, 'Asep Jembatan Ancol', 'asep123', 'asep123');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `identifier` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'student',
  `profile_photo` varchar(255) DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `identifier`, `email`, `password`, `role`, `profile_photo`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Administrator', 'admin', 'admin@sekolah.sch.id', '$2y$10$jcXAsUB5okYDRSE2PwAfceQwnOjw0TY/wEFQ3AnXb8bi08fVjo.vO', 'admin', NULL, NULL, '2026-03-11 21:37:55', '2026-03-18 02:27:07'),
(2, 'Asep Jembatan Ancol', 'asep123', 'asep@sekolah.sch.id', '$2y$10$qEI3hp9u/dxGqHI/lcGz5ubV4.4i2pio4eUBDSH6awY87ZvX3pNR6', 'student', 'profile_photos/Gk9LErjt0YIIJ4johJlShBc9rnZtEofeQP8AygKp.jpg', NULL, '2026-03-12 21:56:05', '2026-03-18 02:27:07'),
(3, 'Pak Tatib', 'tatib', 'tatib@sekolah.sch.id', '$2y$10$AxTqbZ9n9NX9q1xrvQn2i.Z644JJ.UYnRlgjC0w6uBY4vXs11lZ0G', 'tatib', NULL, NULL, '2026-03-18 02:27:07', '2026-03-18 02:27:07'),
(4, 'Bu BK', 'bk', 'bk@sekolah.sch.id', '$2y$10$RznyKJ5xCvk9Er96NQ.BSOckUB2M4GKEEH.HE9qouO5Df6.MuupZi', 'bk', NULL, NULL, '2026-03-18 02:27:07', '2026-03-18 02:27:07'),
(5, 'Pak Sarpras', 'sarpras', 'sarpras@sekolah.sch.id', '$2y$10$NkotCAN3/vYt/osUehMLZuT6xrSlw6Lb4nAOUqWvDtd3Yje.PjcUW', 'sarpras', NULL, NULL, '2026-03-18 02:27:07', '2026-03-18 02:27:07'),
(6, 'Ketua OSIS', 'osis', 'osis@sekolah.sch.id', '$2y$10$l8CSP2UHcL0blKisK3VlUu6NBNubF0x54qHm93IjhnuWSJKjH3cGO', 'osis', NULL, NULL, '2026-03-18 02:27:07', '2026-03-18 02:27:07');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `comments_report_id_foreign` (`report_id`),
  ADD KEY `comments_user_id_foreign` (`user_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `pengaduan`
--
ALTER TABLE `pengaduan`
  ADD PRIMARY KEY (`id_pengaduan`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `petugas`
--
ALTER TABLE `petugas`
  ADD PRIMARY KEY (`id_petugas`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reports_user_id_foreign` (`user_id`),
  ADD KEY `reports_category_id_foreign` (`category_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`no_induk`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_identifier_unique` (`identifier`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `pengaduan`
--
ALTER TABLE `pengaduan`
  MODIFY `id_pengaduan` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `petugas`
--
ALTER TABLE `petugas`
  MODIFY `id_petugas` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `no_induk` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_report_id_foreign` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reports`
--
ALTER TABLE `reports`
  ADD CONSTRAINT `reports_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reports_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
