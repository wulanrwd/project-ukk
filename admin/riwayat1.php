<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Riwayat Laporan - SIGMA</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
    /* Same CSS as the previous code block */
    :root{
      --red-50:#fff5f5; --red-100:#ffe3e3; --red-200:#ffc9c9; --red-300:#ffa8a8;
      --red-400:#ff8787; --red-500:#ff6b6b; --red-600:#fa5252; --red-700:#e03131; --red-800:#c92a2a; --red-900:#a51111;
      --bg:#ffffff; --text:#111827; --muted:#6b7280; --card:#ffffff; --line:#f1f5f9;
      --radius:18px; --shadow:0 10px 30px rgba(229,57,53,.15);
      --sidebar-width: 280px;
    }
    
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body { font-family: 'Poppins', sans-serif; background: linear-gradient(180deg,#fff 0%, #fff 60%, var(--red-50) 100%); color: var(--text); line-height: 1.6; }
    
    .dashboard-container { display: flex; min-height: 100vh; }
    
    .sidebar { width: var(--sidebar-width); background: var(--card); box-shadow: 2px 0 10px rgba(0,0,0,0.05); display: flex; flex-direction: column; z-index: 10; }
    
    .sidebar-header { padding: 1.5rem; border-bottom: 1px solid var(--line); }
    
    .logo { display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 1.5rem; color: var(--red-700); }
    
    .logo-icon { width: 30px; height: 30px; color: var(--red-700); }
    
    .sidebar-nav { flex: 1; padding: 1.5rem 0; }
    
    .sidebar-nav ul { list-style: none; }
    
    .sidebar-nav li a { display: flex; align-items: center; gap: 12px; padding: 0.8rem 1.5rem; color: var(--muted); transition: all 0.3s ease; text-decoration: none; }
    
    .sidebar-nav li a i { width: 24px; text-align: center; font-size: 1.1rem; }
    
    .sidebar-nav li a:hover { color: var(--red-700); background-color: var(--red-50); }
    
    .sidebar-nav li.active a { color: var(--red-700); background-color: var(--red-100); border-left: 3px solid var(--red-700); }
    
    .sidebar-footer { padding: 1.5rem; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; }
    
    .user-profile { display: flex; align-items: center; gap: 12px; }
    
    .avatar { width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, var(--red-300), var(--red-700)); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; }
    
    .user-info { display: flex; flex-direction: column; }
    
    .username { font-weight: 500; font-size: 0.9rem; }
    
    .role { font-size: 0.8rem; color: var(--muted); }
    
    .logout-btn { color: var(--muted); font-size: 1.1rem; transition: color 0.3s ease; }
    
    .logout-btn:hover { color: var(--red-700); }
    
    .main-content { flex: 1; padding: 2rem; background-color: var(--red-50); }
    
    .main-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    
    .main-header h1 { font-size: 1.8rem; font-weight: 600; color: var(--red-900); }
    
    .header-actions { display: flex; align-items: center; gap: 1rem; }
    
    .search-box { position: relative; width: 250px; }
    
    .search-box i { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--muted); }
    
    .search-box input { width: 100%; padding: 0.6rem 1rem 0.6rem 2.5rem; border: 1px solid var(--red-200); border-radius: 8px; background-color: var(--card); transition: all 0.3s ease; }
    
    .search-box input:focus { outline: none; border-color: var(--red-500); box-shadow: 0 0 0 3px rgba(224, 49, 49, 0.2); }
    
    .notifications { position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background-color: var(--card); border-radius: 8px; color: var(--muted); cursor: pointer; transition: all 0.3s ease; }
    
    .notifications:hover { color: var(--red-700); background-color: var(--red-50); }
    
    .badge { position: absolute; top: -5px; right: -5px; width: 18px; height: 18px; background-color: var(--red-700); color: white; border-radius: 50%; font-size: 0.6rem; display: flex; align-items: center; justify-content: center; font-weight: 600; }
    
    .card-list {
        background-color: var(--card);
        border: 1px solid var(--red-100);
        border-radius: 12px;
        box-shadow: var(--shadow);
        padding: 2rem;
    }
    
    .filter-options {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .filter-options .status-buttons {
        display: flex;
        gap: 0.5rem;
    }
    
    .filter-options .status-buttons button {
        padding: 0.5rem 1rem;
        border: 1px solid var(--red-200);
        border-radius: 20px;
        background-color: transparent;
        color: var(--muted);
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
    }
    
    .filter-options .status-buttons button:hover,
    .filter-options .status-buttons button.active {
        background-color: var(--red-700);
        color: var(--white);
        border-color: var(--red-700);
    }
    
    table { width: 100%; border-collapse: collapse; }
    
    th, td { padding: 1rem; text-align: left; border-bottom: 1px solid var(--line); }
    
    th { font-weight: 500; font-size: 0.85rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; }
    
    td { font-size: 0.9rem; vertical-align: middle; }
    
    .status-badge { display: inline-block; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.75rem; font-weight: 500; }
    
    .status-badge.new { background-color: var(--red-50); color: var(--red-700); border: 1px solid var(--red-200); }
    
    .status-badge.process { background-color: rgba(241, 196, 15, 0.1); color: #f1c40f; }
    
    .status-badge.done { background-color: rgba(46, 204, 113, 0.1); color: #2ecc71; }
    
    .priority-badge { display: inline-block; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.75rem; font-weight: 500; }
    
    .priority-badge.high { background-color: rgba(231, 76, 60, 0.1); color: #e74c3c; }
    
    .priority-badge.important { background-color: rgba(230, 126, 34, 0.1); color: #e67e22; }
    
    .priority-badge.medium { background-color: rgba(241, 196, 15, 0.1); color: #f1c40f; }
    
    .priority-badge.low { background-color: rgba(46, 204, 113, 0.1); color: #2ecc71; }
    
    .action-btn { width: 30px; height: 30px; border: none; border-radius: 6px; background-color: transparent; color: var(--muted); cursor: pointer; transition: all 0.3s ease; }
    
    .action-btn:hover { background-color: var(--red-100); color: var(--red-700); }
    
    .action-btn.view:hover { color: var(--red-700); }
    
    .action-btn.process:hover { color: var(--red-700); }
    
    .action-btn.archive:hover { color: var(--muted); }
    
    @media (max-width: 1200px) { .chart-section { grid-template-columns: 1fr; } }
    
    @media (max-width: 992px) {
        .sidebar { width: 80px; overflow: hidden; }
        .logo span, .sidebar-nav li a span, .user-info { display: none; }
        .sidebar-nav li a { justify-content: center; }
        .sidebar-footer { justify-content: center; }
        .logout-btn { display: none; }
    }
    
    @media (max-width: 768px) {
        .main-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
        .header-actions { width: 100%; justify-content: space-between; }
        .search-box { flex: 1; }
    }
    
    @media (max-width: 576px) {
        .main-content { padding: 1rem; }
        .stats-cards { grid-template-columns: 1fr; }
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
                    <li><a href="dash.php"><i class="fas fa-home"></i><span>Dashboard</span></a></li>
                    <li><a href="pengajuan_masuk.php"><i class="fas fa-file-alt"></i><span>Pengajuan Masuk</span></a></li>
                    <li><a href="statistik.php"><i class="fas fa-chart-line"></i><span>Statistik</span></a></li>
                    <li class="active"><a href="#"><i class="fas fa-history"></i><span>Riwayat Laporan</span></a></li>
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
                <h1>Riwayat Laporan</h1>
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

            <section class="card-list">
                <table>
                    <thead>
                        <tr>
                            <th>ID Laporan</th>
                            <th>Judul Masalah</th>
                            <th>Kategori</th>
                            <th>Tanggal Selesai</th>
                            <th>Status</th>
                            <th>Divisi</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#003</td>
                            <td>Kaca jendela pecah di Lab Kimia</td>
                            <td>Fasilitas</td>
                            <td>10 Mei 2025</td>
                            <td><span class="status-badge done">Selesai</span></td>
                            <td>Sarpras</td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                            </td>
                        </tr>
                        <tr>
                            <td>#005</td>
                            <td>Laporan kehilangan alat peraga</td>
                            <td>Fasilitas</td>
                            <td>8 Mei 2025</td>
                            <td><span class="status-badge done">Selesai</span></td>
                            <td>Sarpras</td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                            </td>
                        </tr>
                        <tr>
                            <td>#006</td>
                            <td>Masalah kebersihan toilet</td>
                            <td>Ketertiban</td>
                            <td>7 Mei 2025</td>
                            <td><span class="status-badge done">Selesai</span></td>
                            <td>Tatib</td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                <button class="action-btn archive"><i class="fas fa-archive"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </main>
    </div>
</body>
</html>