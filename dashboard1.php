<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard SIGMA</title>
    <link rel="stylesheet" href="assets/css//dashboard.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <div class="dashboard-container">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="logo">
                    <svg width="30" height="30" viewBox="0 0 40 40" class="logo-icon">
                        <path d="M20 0C8.96 0 0 8.96 0 20s8.96 20 20 20 20-8.96 20-20S31.04 0 20 0zm0 36c-8.84 0-16-7.16-16-16S11.16 4 20 4s16 7.16 16 16-7.16 16-16 16z" fill="currentColor"/>
                        <path d="M28 12H12c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V14c0-1.1-.9-2-2-2zm-8 6l-4 4h8l-4-4z" fill="currentColor"/>
                    </svg>
                    <span>SIGMA</span>
                </div>
            </div>
            
            <nav class="sidebar-nav">
                <ul>
                    <li class="active">
                        <a href="#">
                            <i class="fas fa-home"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <i class="fas fa-file-alt"></i>
                            <span>Laporan Saya</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <i class="fas fa-plus-circle"></i>
                            <span>Buat Laporan</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <i class="fas fa-chart-line"></i>
                            <span>Statistik</span>
                        </a>
                    </li>
                    <li>
            <a href="verifikasi.php">
                <i class="fas fa-check-square"></i>
                <span>Verifikasi Laporan</span>
            </a>
            </li>
            <li>
            <a href="divisi.php">
                <i class="fas fa-sitemap"></i>
                <span>Manajemen Divisi</span>
            </a>
            </li>
            <li>
            <a href="riwayat.php">
                <i class="fas fa-history"></i>
                <span>Riwayat Laporan</span>
            </a>
            </li>
            <li>
            <a href="user.php">
                <i class="fas fa-users-cog"></i>
                <span>Kelola Pengguna</span>
            </a>
            </li>

                    <li>
                        <a href="#">
                            <i class="fas fa-cog"></i>
                            <span>Pengaturan</span>
                        </a>
                    </li>
                </ul>
            </nav>
            
            <div class="sidebar-footer">
                <div class="user-profile">
                    <div class="avatar">AD</div>
                    <div class="user-info">
                        <span class="username">Admin Dashboard</span>
                        <span class="role">Administrator</span>
                    </div>
                </div>
                <a href="logout.php" class="logout-btn">
                    <i class="fas fa-sign-out-alt"></i>
                </a>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <header class="main-header">
                <h1>Dashboard</h1>
                <div class="header-actions">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Cari laporan...">
                    </div>
                    <div class="notifications">
                        <i class="fas fa-bell"></i>
                        <span class="badge">3</span>
                    </div>
                </div>
            </header>

            <!-- Stats Cards -->
            <section class="stats-cards">
                <div class="stat-card">
                    <div class="stat-icon" style="background-color: rgba(67, 97, 238, 0.1);">
                        <i class="fas fa-file-alt" style="color: #4361ee;"></i>
                    </div>
                    <div class="stat-info">
                        <span class="stat-value">24</span>
                        <span class="stat-label">Laporan Baru</span>
                    </div>
                    <div class="stat-trend up">
                        <i class="fas fa-arrow-up"></i> 12%
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon" style="background-color: rgba(114, 9, 183, 0.1);">
                        <i class="fas fa-check-circle" style="color: #7209b7;"></i>
                    </div>
                    <div class="stat-info">
                        <span class="stat-value">156</span>
                        <span class="stat-label">Laporan Selesai</span>
                    </div>
                    <div class="stat-trend up">
                        <i class="fas fa-arrow-up"></i> 8%
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="background-color: rgba(247, 37, 133, 0.1);">
                        <i class="fas fa-clock" style="color: #f72585;"></i>
                    </div>
                    <div class="stat-info">
                        <span class="stat-value">42</span>
                        <span class="stat-label">Dalam Proses</span>
                    </div>
                    <div class="stat-trend down">
                        <i class="fas fa-arrow-down"></i> 5%
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon" style="background-color: rgba(76, 201, 240, 0.1);">
                        <i class="fas fa-users" style="color: #4cc9f0;"></i>
                    </div>
                    <div class="stat-info">
                        <span class="stat-value">89</span>
                        <span class="stat-label">Pengguna Aktif</span>
                    </div>
                    <div class="stat-trend up">
                        <i class="fas fa-arrow-up"></i> 15%
                    </div>
                </div>
            </section>

            <!-- Main Charts -->
            <section class="chart-section">
                <div class="main-chart">
                    <div class="chart-header">
                        <h3>Aktivitas Laporan 30 Hari Terakhir</h3>
                        <select class="chart-filter">
                            <option>30 Hari</option>
                            <option>7 Hari</option>
                            <option>24 Jam</option>
                        </select>
                    </div>
                    <div class="chart-container">
                        <!-- This would be replaced with actual chart (Chart.js, etc) -->
                        <div class="chart-placeholder">
                            <img src="assets/images/chart-placeholder.svg" alt="Chart Placeholder">
                        </div>
                    </div>
                </div>
                
                <div class="pie-chart">
                    <div class="chart-header">
                        <h3>Distribusi Jenis Laporan</h3>
                    </div>
                    <div class="chart-container">
                        <!-- Pie chart placeholder -->
                        <div class="chart-placeholder">
                            <img src="assets/images/pie-chart-placeholder.svg" alt="Pie Chart Placeholder">
                        </div>
                        <div class="chart-legend">
                            <div class="legend-item">
                                <span class="legend-color" style="background-color: #4361ee;"></span>
                                <span>Fasilitas</span>
                                <span>32%</span>
                            </div>
                            <div class="legend-item">
                                <span class="legend-color" style="background-color: #7209b7;"></span>
                                <span>Bullying</span>
                                <span>24%</span>
                            </div>
                            <div class="legend-item">
                                <span class="legend-color" style="background-color: #f72585;"></span>
                                <span>Ketertiban</span>
                                <span>18%</span>
                            </div>
                            <div class="legend-item">
                                <span class="legend-color" style="background-color: #4cc9f0;"></span>
                                <span>Lainnya</span>
                                <span>26%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Recent Reports -->
            <section class="recent-reports">
                <div class="section-header">
                    <h3>Laporan Terbaru</h3>
                    <a href="#" class="view-all">Lihat Semua</a>
                </div>
                
                <div class="reports-table">
                    <table>
                        <thead>
                            <tr>
                                <th>ID Laporan</th>
                                <th>Jenis</th>
                                <th>Tanggal</th>
                                <th>Status</th>
                                <th>Prioritas</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#SIGMA-0042</td>
                                <td>Fasilitas</td>
                                <td>12 Mei 2025</td>
                                <td><span class="status-badge new">Baru</span></td>
                                <td><span class="priority-badge high">Tinggi</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#SIGMA-0041</td>
                                <td>Bullying</td>
                                <td>11 Mei 2025</td>
                                <td><span class="status-badge process">Proses</span></td>
                                <td><span class="priority-badge urgent">Penting</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#SIGMA-0040</td>
                                <td>Ketertiban</td>
                                <td>10 Mei 2025</td>
                                <td><span class="status-badge done">Selesai</span></td>
                                <td><span class="priority-badge medium">Sedang</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#SIGMA-0039</td>
                                <td>Fasilitas</td>
                                <td>9 Mei 2025</td>
                                <td><span class="status-badge process">Proses</span></td>
                                <td><span class="priority-badge medium">Sedang</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#SIGMA-0038</td>
                                <td>Lainnya</td>
                                <td>8 Mei 2025</td>
                                <td><span class="status-badge new">Baru</span></td>
                                <td><span class="priority-badge low">Rendah</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>

    <script src="assets/js/dashboard.js"></script>
</body>
</html> 