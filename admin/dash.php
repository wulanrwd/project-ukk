<?php
 include '../inc/koneksi.php'; 

// Query untuk mengambil 5 laporan terbaru
$sql_laporan_terbaru = "SELECT id_pengaduan, isi_laporan, tgl_pengaduan, status FROM pengaduan ORDER BY tgl_pengaduan DESC LIMIT 5";
$result_laporan_terbaru = mysqli_query($config, $sql_laporan_terbaru);

$user = mysqli_query($config, "SELECT * FROM user");
$jml_user = mysqli_num_rows($user);

$pengaduan = mysqli_query($config, "SELECT * FROM pengaduan");
$jml_pengaduan = mysqli_num_rows($pengaduan);

$tanggapan = mysqli_query($config, "SELECT * FROM tanggapan");
$jml_tanggapan = mysqli_num_rows($tanggapan);

$petugas = mysqli_query($config, "SELECT * FROM petugas");
$jml_petugas = mysqli_num_rows($petugas);

// Hitung laporan berdasarkan status
$laporan_proses = mysqli_query($config, "SELECT * FROM pengaduan WHERE status = 'proses'");
$jml_proses = mysqli_num_rows($laporan_proses);

$laporan_selesai = mysqli_query($config, "SELECT * FROM pengaduan WHERE status = 'selesai'");
$jml_selesai = mysqli_num_rows($laporan_selesai);

// Data untuk grafik - mengambil data 7 hari terakhir
$end_date = date('Y-m-d');
$start_date = date('Y-m-d', strtotime('-7 days'));

$sql_chart_data = "SELECT DATE(tgl_pengaduan) as tanggal, COUNT(*) as jumlah 
                   FROM pengaduan 
                   WHERE tgl_pengaduan BETWEEN '$start_date' AND '$end_date' 
                   GROUP BY DATE(tgl_pengaduan) 
                   ORDER BY tanggal";
$result_chart_data = mysqli_query($config, $sql_chart_data);

$chart_labels = [];
$chart_data = [];

// Inisialisasi array dengan 7 hari terakhir
for ($i = 6; $i >= 0; $i--) {
    $date = date('Y-m-d', strtotime("-$i days"));
    $chart_labels[] = date('d M', strtotime($date));
    $chart_data[] = 0; // Default value
}

// Isi data dari database
while ($row = mysqli_fetch_assoc($result_chart_data)) {
    $date = date('d M', strtotime($row['tanggal']));
    $index = array_search($date, $chart_labels);
    if ($index !== false) {
        $chart_data[$index] = (int)$row['jumlah'];
    }
}

// Data untuk pie chart (contoh statis, bisa diganti dengan data dinamis dari database)
$pie_labels = ['Fasilitas', 'Ketertiban', 'Bullying', 'Lainnya'];
$pie_data = [39, 29, 24, 10];
$pie_colors = ['#5d3fd3', '#ff6b6b', '#ffc9c9', '#ffa8a8'];

?>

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
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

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
        overflow-x: hidden;
    }
    
    .dashboard-container {
        display: flex;
        min-height: 100vh;
    }
    
    /* Sidebar Styles - PERBAIKAN: Tetap di posisi kiri */
    .sidebar {
        width: var(--sidebar-width);
        background: var(--card);
        box-shadow: 2px 0 10px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        z-index: 10;
        position: fixed;
        height: 100vh;
        left: 0;
        top: 0;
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
    
    /* PERBAIKAN: Footer sidebar tetap di bawah */
    .sidebar-footer {
        padding: 1.5rem;
        border-top: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: auto; /* Ini yang membuat footer tetap di bawah */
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
    
    /* Main Content Styles - PERBAIKAN: Margin untuk konten utama */
    .main-content {
        flex: 1;
        padding: 2rem;
        background-color: var(--red-50);
        margin-left: var(--sidebar-width);
        width: calc(100% - var(--sidebar-width));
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
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .chart-filter:hover {
        border-color: var(--red-500);
        color: var(--red-700);
    }
    
    .chart-container {
        height: 300px;
        position: relative;
    }

    /* Hilangkan placeholder, kita akan pakai canvas */
    .chart-placeholder {
        display: none;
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
        
        .main-content {
            margin-left: 80px;
            width: calc(100% - 80px);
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
                <a href="indegs.php" class="logout-btn"><i class="fas fa-sign-out-alt"></i></a>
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
                        <span class="stat-value"><?= $jml_pengaduan; ?></span>
                        <span class="stat-label">Laporan Baru</span>
                    </div>
                </div>
                <div class="stat-card ongoing-reports">
                    <div class="stat-icon" style="background-color: rgba(241, 196, 15, 0.1); color: #f1c40f;"><i class="fas fa-sync-alt"></i></div>
                    <div class="stat-info">
                        <span class="stat-value"><?= $jml_proses; ?></span>
                        <span class="stat-label">Dalam Proses</span>
                    </div>
                </div>
                <div class="stat-card completed-reports">
                    <div class="stat-icon" style="background-color: rgba(46, 204, 113, 0.1); color: #2ecc71;"><i class="fas fa-check-circle"></i></div>
                    <div class="stat-info">
                        <span class="stat-value"><?= $jml_selesai; ?></span>
                        <span class="stat-label">Laporan Selesai</span>
                    </div>
                </div>
                <div class="stat-card active-users">
                    <div class="stat-icon" style="background-color: rgba(76, 201, 240, 0.1); color: #4cc9f0;"><i class="fas fa-users"></i></div>
                    <div class="stat-info">
                        <span class="stat-value"><?= $jml_user; ?></span>
                        <span class="stat-label">Pengguna Aktif</span>
                    </div>
                </div>
            </section>

            <section class="chart-section">
                <div class="main-chart">
                    <div class="chart-header">
                        <h3>Aktivitas Laporan</h3>
                        <select class="chart-filter" id="timeFilter">
                            <option value="7">7 Hari Terakhir</option>
                            <option value="30" selected>1 Bulan Terakhir</option>
                            <option value="365">1 Tahun Terakhir</option>
                        </select>
                    </div>
                    <div class="chart-container">
                        <canvas id="barChart"></canvas>
                    </div>
                </div>
                <div class="pie-chart">
                    <div class="chart-header">
                        <h3>Distribusi Jenis Laporan</h3>
                    </div>
                    <div class="chart-container">
                        <canvas id="pieChart"></canvas>
                    </div>
                    <div class="chart-legend">
                        <?php for ($i = 0; $i < count($pie_labels); $i++): ?>
                        <div class="legend-item">
                            <span class="legend-color" style="background-color: <?= $pie_colors[$i] ?>;"></span>
                            <span><?= $pie_labels[$i] ?></span>
                            <span><?= $pie_data[$i] ?>%</span>
                        </div>
                        <?php endfor; ?>
                    </div>
                </div>
            </section>

            <section class="recent-reports">
                <div class="section-header">
                    <h3>Laporan Terbaru</h3>
                    <a href="pengajuan_masuk.php" class="view-all">Lihat Semua</a>
                </div>
                <div class="reports-table">
                    <table>
                        <thead>
                            <tr>
                                <th>ID Laporan</th>
                                <th>Isi Laporan</th>
                                <th>Tanggal</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                        <?php
                        // Perulangan untuk menampilkan setiap baris laporan dari database
                        if (mysqli_num_rows($result_laporan_terbaru) > 0) {
                            while ($row = mysqli_fetch_assoc($result_laporan_terbaru)) {
                                // Tentukan kelas CSS untuk badge status
                                $status_class = 'new';
                                $status_text = 'Baru';
                                
                                if ($row['status'] == 'proses') {
                                    $status_class = 'process';
                                    $status_text = 'Proses';
                                } elseif ($row['status'] == 'selesai') {
                                    $status_class = 'done';
                                    $status_text = 'Selesai';
                                }
                        ?>
                        <tr>
                            <td>#<?php echo htmlspecialchars($row['id_pengaduan']); ?></td>
                            <td><?php echo htmlspecialchars(substr($row['isi_laporan'], 0, 50)) . '...'; ?></td>
                            <td><?php echo date('d M Y', strtotime($row['tgl_pengaduan'])); ?></td>
                            <td><span class="status-badge <?php echo $status_class; ?>"><?php echo $status_text; ?></span></td>
                            <td>
                                <a href="detail_laporan.php?id=<?php echo $row['id_pengaduan']; ?>" class="action-btn view"><i class="fas fa-eye"></i></a>
                            </td>
                        </tr>
                        <?php
                            }
                        } else {
                            echo '<tr><td colspan="5" style="text-align:center;">Belum ada laporan terbaru.</td></tr>';
                        }
                        ?>
                    </tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>

    <script>
        // Data untuk grafik dari PHP
        const chartData = {
            labels: <?php echo json_encode($chart_labels); ?>,
            data: <?php echo json_encode($chart_data); ?>
        };

        // Data dan konfigurasi untuk Grafik Batang (Bar Chart)
        let barChartData = {
            labels: chartData.labels,
            datasets: [{
                label: 'Jumlah Laporan',
                data: chartData.data,
                backgroundColor: 'rgba(250, 82, 82, 0.8)', // Warna batang
                borderColor: 'rgb(250, 82, 82)',
                borderWidth: 1
            }]
        };

        const barChartConfig = {
            type: 'bar',
            data: barChartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        };

        // Menggambar Grafik Batang
        const barCtx = document.getElementById('barChart').getContext('2d');
        let barChart = new Chart(barCtx, barChartConfig);

        // Data dan konfigurasi untuk Grafik Lingkaran (Pie Chart)
        const pieChartData = {
            labels: <?php echo json_encode($pie_labels); ?>,
            datasets: [{
                data: <?php echo json_encode($pie_data); ?>,
                backgroundColor: <?php echo json_encode($pie_colors); ?>,
                hoverOffset: 4
            }]
        };

        const pieChartConfig = {
            type: 'pie',
            data: pieChartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // Sembunyikan legenda bawaan karena kita sudah punya di HTML
                    }
                }
            }
        };
        
        // Menggambar Grafik Lingkaran
        const pieCtx = document.getElementById('pieChart').getContext('2d');
        new Chart(pieCtx, pieChartConfig);

        // Fungsi untuk memperbarui grafik berdasarkan filter waktu
        function updateChart(days) {
            // Simulasi data berdasarkan jumlah hari
            // Dalam implementasi nyata, Anda akan mengambil data dari server
            let newLabels = [];
            let newData = [];
            
            const today = new Date();
            
            if (days === 7) {
                // Data 7 hari
                for (let i = 6; i >= 0; i--) {
                    const date = new Date();
                    date.setDate(today.getDate() - i);
                    newLabels.push(date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }));
                    newData.push(Math.floor(Math.random() * 10) + 1); // Data acak
                }
            } else if (days === 30) {
                // Data 30 hari (per minggu)
                for (let i = 3; i >= 0; i--) {
                    const date = new Date();
                    date.setDate(today.getDate() - (i * 7));
                    newLabels.push('Minggu ' + (4 - i));
                    newData.push(Math.floor(Math.random() * 20) + 5); // Data acak
                }
            } else if (days === 365) {
                // Data 12 bulan
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                newLabels = months;
                for (let i = 0; i < 12; i++) {
                    newData.push(Math.floor(Math.random() * 30) + 10); // Data acak
                }
            }
            
            // Perbarui grafik
            barChart.data.labels = newLabels;
            barChart.data.datasets[0].data = newData;
            barChart.update();
        }

        // Event listener untuk filter waktu
        document.getElementById('timeFilter').addEventListener('change', function() {
            const days = parseInt(this.value);
            updateChart(days);
        });

        // Inisialisasi grafik dengan data 30 hari (default)
        updateChart(30);
    </script>
</body>
</html>