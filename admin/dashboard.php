<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin - SIGMA</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
    /* Dashboard Styles */
    :root{
      --red-50:#fff5f5; --red-100:#ffe3e3; --red-200:#ffc9c9; --red-300:#ffa8a8;
      --red-400:#ff8787; --red-500:#ff6b6b; --red-600:#fa5252; --red-700:#e03131; --red-800:#c92a2a; --red-900:#a51111;
      --bg:#ffffff; --text:#111827; --muted:#6b7280; --card:#ffffff; --line:#f1f5f9;
      --radius:18px; --shadow:0 10px 30px rgba(229,57,53,.15);
      --sidebar-width: 280px;
    }
    
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    
    body {
        font-family: 'Poppins', sans-serif;
        background: linear-gradient(180deg,#fff 0%, #fff 60%, var(--red-50) 100%);
        color: var(--text);
        line-height: 1.6;
    }
    
    .dashboard-container {
        display: flex;
        min-height: 100vh;
    }
    
    /* Sidebar Styles */
    .sidebar {
        width: var(--sidebar-width);
        background: var(--card);
        box-shadow: 2px 0 10px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        z-index: 10;
    }
    
    .sidebar-header {
        padding: 1.5rem;
        border-bottom: 1px solid var(--line);
    }
    
    .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 700;
        font-size: 1.5rem;
        color: var(--red-700);
    }
    
    .logo-icon {
        width: 30px;
        height: 30px;
        color: var(--red-700);
    }
    
    .sidebar-nav {
        flex: 1;
        padding: 1.5rem 0;
    }
    
    .sidebar-nav ul {
        list-style: none;
    }
    
    .sidebar-nav li a {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0.8rem 1.5rem;
        color: var(--muted);
        transition: all 0.3s ease;
    }
    
    .sidebar-nav li a i {
        width: 24px;
        text-align: center;
        font-size: 1.1rem;
    }
    
    .sidebar-nav li a:hover {
        color: var(--red-700);
        background-color: var(--red-50);
    }
    
    .sidebar-nav li.active a {
        color: var(--red-700);
        background-color: var(--red-100);
        border-left: 3px solid var(--red-700);
    }
    
    .sidebar-footer {
        padding: 1.5rem;
        border-top: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    .user-profile {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, var(--red-300), var(--red-700));
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
    }
    
    .user-info {
        display: flex;
        flex-direction: column;
    }
    
    .username {
        font-weight: 500;
        font-size: 0.9rem;
    }
    
    .role {
        font-size: 0.8rem;
        color: var(--muted);
    }
    
    .logout-btn {
        color: var(--muted);
        font-size: 1.1rem;
        transition: color 0.3s ease;
    }
    
    .logout-btn:hover {
        color: var(--red-700);
    }
    
    /* Main Content Styles */
    .main-content {
        flex: 1;
        padding: 2rem;
        background-color: var(--red-50);
    }
    
    .main-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
    }
    
    .main-header h1 {
        font-size: 1.8rem;
        font-weight: 600;
        color: var(--red-900);
    }
    
    .header-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .search-box {
        position: relative;
        width: 250px;
    }
    
    .search-box i {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--muted);
    }
    
    .search-box input {
        width: 100%;
        padding: 0.6rem 1rem 0.6rem 2.5rem;
        border: 1px solid var(--red-200);
        border-radius: 8px;
        background-color: var(--card);
        transition: all 0.3s ease;
    }
    
    .search-box input:focus {
        outline: none;
        border-color: var(--red-500);
        box-shadow: 0 0 0 3px rgba(224, 49, 49, 0.2);
    }
    
    .notifications {
        position: relative;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--card);
        border-radius: 8px;
        color: var(--muted);
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .notifications:hover {
        color: var(--red-700);
        background-color: var(--red-50);
    }
    
    .badge {
        position: absolute;
        top: -5px;
        right: -5px;
        width: 18px;
        height: 18px;
        background-color: var(--red-700);
        color: white;
        border-radius: 50%;
        font-size: 0.6rem;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
    }
    
    /* Stats Cards */
    .stats-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
    }
    
    .stat-card {
        background: linear-gradient(180deg,#fff, var(--red-50));
        border: 1px solid var(--red-100);
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        gap: 1rem;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 15px rgba(0,0,0,0.1);
    }
    
    .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
    }
    
    .stat-info {
        flex: 1;
    }
    
    .stat-value {
        font-size: 1.5rem;
        font-weight: 600;
        display: block;
        line-height: 1.2;
    }
    
    .stat-label {
        font-size: 0.85rem;
        color: var(--muted);
    }
    
    .stat-trend {
        font-size: 0.85rem;
        font-weight: 500;
    }
    
    .stat-trend.up {
        color: #2ecc71;
    }
    
    .stat-trend.down {
        color: #e74c3c;
    }
    
    /* Chart Section */
    .chart-section {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 1.5rem;
        margin-bottom: 2rem;
    }
    
    .main-chart, .pie-chart {
        background: var(--card);
        border-radius: 12px;
        box-shadow: var(--shadow);
        padding: 1.5rem;
        border: 1px solid var(--red-100);
    }
    
    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .chart-header h3 {
        font-size: 1.1rem;
        font-weight: 500;
        color: var(--red-900);
    }
    
    .chart-filter {
        padding: 0.4rem 0.8rem;
        border: 1px solid var(--line);
        border-radius: 6px;
        background-color: var(--card);
        color: var(--muted);
        font-size: 0.85rem;
    }
    
    .chart-container {
        height: 300px;
        position: relative;
    }
    
    .chart-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--red-50);
        border-radius: 8px;
    }
    
    .chart-placeholder img {
        max-width: 80%;
        opacity: 0.7;
    }
    
    .chart-legend {
        margin-top: 1rem;
    }
    
    .legend-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--line);
        font-size: 0.85rem;
    }
    
    .legend-item:last-child {
        border-bottom: none;
    }
    
    .legend-color {
        width: 12px;
        height: 12px;
        border-radius: 3px;
        display: inline-block;
        margin-right: 8px;
    }
    
    /* Recent Reports */
    .recent-reports {
        background-color: var(--card);
        border-radius: 12px;
        box-shadow: var(--shadow);
        padding: 1.5rem;
        border: 1px solid var(--red-100);
    }
    
    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .section-header h3 {
        font-size: 1.1rem;
        font-weight: 500;
        color: var(--red-900);
    }
    
    .view-all {
        font-size: 0.85rem;
        color: var(--red-700);
        text-decoration: none;
        transition: color 0.3s ease;
    }
    
    .view-all:hover {
        color: var(--red-900);
        text-decoration: underline;
    }
    
    .reports-table {
        overflow-x: auto;
    }
    
    table {
        width: 100%;
        border-collapse: collapse;
    }
    
    th, td {
        padding: 1rem;
        text-align: left;
        border-bottom: 1px solid var(--line);
    }
    
    th {
        font-weight: 500;
        font-size: 0.85rem;
        color: var(--muted);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    td {
        font-size: 0.9rem;
        vertical-align: middle;
    }
    
    .status-badge {
        display: inline-block;
        padding: 0.3rem 0.8rem;
        border-radius: 20px;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .status-badge.new {
        background-color: var(--red-50);
        color: var(--red-700);
        border: 1px solid var(--red-200);
    }
    
    .status-badge.process {
        background-color: rgba(241, 196, 15, 0.1);
        color: #f1c40f;
    }
    
    .status-badge.done {
        background-color: rgba(46, 204, 113, 0.1);
        color: #2ecc71;
    }
    
    .priority-badge {
        display: inline-block;
        padding: 0.3rem 0.8rem;
        border-radius: 20px;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .priority-badge.high {
        background-color: rgba(231, 76, 60, 0.1);
        color: #e74c3c;
    }
    
    .priority-badge.important {
        background-color: rgba(230, 126, 34, 0.1);
        color: #e67e22;
    }
    
    .priority-badge.medium {
        background-color: rgba(241, 196, 15, 0.1);
        color: #f1c40f;
    }
    
    .priority-badge.low {
        background-color: rgba(46, 204, 113, 0.1);
        color: #2ecc71;
    }
    
    .action-btn {
        width: 30px;
        height: 30px;
        border: none;
        border-radius: 6px;
        background-color: transparent;
        color: var(--muted);
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .action-btn:hover {
        background-color: var(--red-100);
        color: var(--red-700);
    }
    
    .action-btn.view:hover {
        color: var(--red-700);
    }
    
    .action-btn.process:hover {
        color: var(--red-700);
    }
    
    .action-btn.archive:hover {
        color: var(--muted);
    }
    
    /* Responsive Design */
    @media (max-width: 1200px) {
        .chart-section {
            grid-template-columns: 1fr;
        }
    }
    
    @media (max-width: 992px) {
        .sidebar {
            width: 80px;
            overflow: hidden;
        }
    
        .logo span, .sidebar-nav li a span, .user-info {
            display: none;
        }
    
        .sidebar-nav li a {
            justify-content: center;
        }
    
        .sidebar-footer {
            justify-content: center;
        }
    
        .logout-btn {
            display: none;
        }
    }
    
    @media (max-width: 768px) {
        .main-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
    
        .header-actions {
            width: 100%;
            justify-content: space-between;
        }
    
        .search-box {
            flex: 1;
        }
    }
    
    @media (max-width: 576px) {
        .main-content {
            padding: 1rem;
        }
    
        .stats-cards {
            grid-template-columns: 1fr;
        }
    }
    </style>
</head>
<body>
    <div class="dashboard-container">
        <aside class="sidebar">
            <div class="sidebar-header">
                <span class="logo">
                    <i class="fas fa-bullhorn logo-icon"></i>
                    <span>SIGMA</span>
                </span>
            </div>
            <nav class="sidebar-nav">
                <ul>
                    <li class="active"><a href="dashboard.php"><i class="fas fa-home"></i><span>Dashboard</span></a></li>
                    <li><a href="pengajuan_masuk.php"><i class="fas fa-file-alt"></i><span>Pengajuan Masuk</span></a></li>
                    <li><a href="statistik.php"><i class="fas fa-chart-line"></i><span>Statistik</span></a></li>
                    <li><a href="riwayat.php"><i class="fas fa-history"></i><span>Riwayat Laporan</span></a></li>
                    <li><a href="pengaturan.php"><i class="fas fa-cog"></i><span>Pengaturan</span></a></li>
                </ul>
            </nav>
            <div class="sidebar-footer">
                <div class="user-profile">
                    <div class="avatar">A</div>
                    <div class="user-info">
                        <span class="username">Admin</span>
                        <span class="role">Administrator</span>
                    </div>
                </div>
                <a href="#" class="logout-btn"><i class="fas fa-sign-out-alt"></i></a>
            </div>
        </aside>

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

            <section class="stats-cards">
                <div class="stat-card new-reports">
                    <div class="stat-icon" style="background-color: var(--red-100); color: var(--red-700);"><i class="fas fa-folder"></i></div>
                    <div class="stat-info">
                        <span class="stat-value">12</span>
                        <span class="stat-label">Laporan Baru</span>
                    </div>
                </div>
                <div class="stat-card ongoing-reports">
                    <div class="stat-icon" style="background-color: rgba(241, 196, 15, 0.1); color: #f1c40f;"><i class="fas fa-sync-alt"></i></div>
                    <div class="stat-info">
                        <span class="stat-value">10</span>
                        <span class="stat-label">Dalam Proses</span>
                    </div>
                </div>
                <div class="stat-card completed-reports">
                    <div class="stat-icon" style="background-color: rgba(46, 204, 113, 0.1); color: #2ecc71;"><i class="fas fa-check-circle"></i></div>
                    <div class="stat-info">
                        <span class="stat-value">14</span>
                        <span class="stat-label">Laporan Selesai</span>
                    </div>
                </div>
                <div class="stat-card active-users">
                    <div class="stat-icon" style="background-color: rgba(76, 201, 240, 0.1); color: #4cc9f0;"><i class="fas fa-users"></i></div>
                    <div class="stat-info">
                        <span class="stat-value">40</span>
                        <span class="stat-label">Pengguna Aktif</span>
                    </div>
                </div>
            </section>

            <section class="chart-section">
                <div class="main-chart">
                    <div class="chart-header">
                        <h3>Aktivitas Laporan 30 Hari Terakhir</h3>
                        <span class="chart-filter">30 Hari</span>
                    </div>
                    <div class="chart-container">
                        <div class="chart-placeholder"><img src="https://i.ibb.co/6P6X2tK/Bar-Chart.png" alt="Aktivitas Laporan"></div>
                    </div>
                </div>
                <div class="pie-chart">
                    <div class="chart-header">
                        <h3>Distribusi Jenis Laporan</h3>
                    </div>
                    <div class="chart-container">
                        <div class="chart-placeholder"><img src="https://i.ibb.co/3Wq87rX/Pie-Chart.png" alt="Distribusi Laporan"></div>
                    </div>
                    <div class="chart-legend">
                        <div class="legend-item"><span class="legend-color" style="background-color: #5d3fd3;"></span><span>Fasilitas</span><span>39%</span></div>
                        <div class="legend-item"><span class="legend-color" style="background-color: #ff6b6b;"></span><span>Ketertiban</span><span>29%</span></div>
                        <div class="legend-item"><span class="legend-color" style="background-color: #ffc9c9;"></span><span>Bullying</span><span>24%</span></div>
                        <div class="legend-item"><span class="legend-color" style="background-color: #ffa8a8;"></span><span>Lainnya</span><span>10%</span></div>
                        </div>
                </div>
            </section>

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
                                <td>#001</td>
                                <td>Fasilitas</td>
                                <td>12 Mei 2025</td>
                                <td><span class="status-badge new">Baru</span></td>
                                <td><span class="priority-badge high">Tinggi</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                    <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#002</td>
                                <td>Bullying</td>
                                <td>11 Mei 2025</td>
                                <td><span class="status-badge process">Proses</span></td>
                                <td><span class="priority-badge important">Penting</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                    <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>#003</td>
                                <td>Ketertiban</td>
                                <td>10 Mei 2025</td>
                                <td><span class="status-badge done">Selesai</span></td>
                                <td><span class="priority-badge medium">Sedang</span></td>
                                <td>
                                    <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn process"><i class="fas fa-edit"></i></button>
                                    <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>
</body>
</html>
