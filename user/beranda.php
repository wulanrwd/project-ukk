<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Beranda - SIGMA</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    
    <style>
    :root {
        --red-50: #fff5f5;
        --red-100: #ffe3e3;
        --red-200: #ffc9c9;
        --red-300: #ffa8a8;
        --red-400: #ff8787;
        --red-500: #ff6b6b;
        --red-600: #fa5252;
        --red-700: #e03131;
        --red-800: #c92a2a;
        --red-900: #a51111;
        --text: #111827;
        --muted: #6b7280;
        --card: #ffffff;
        --sidebar-bg: #f9fafb;
    }
    
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
        font-family: 'Poppins', sans-serif;
        background-color: var(--red-50);
        color: var(--text);
    }
    
    /* ===== TATA LETAK HALAMAN UTAMA DENGAN FLEXBOX ===== */
    .main-container {
        display: flex; /* Mengaktifkan Flexbox untuk tata letak samping */
        min-height: 100vh; /* Agar halaman selalu setinggi viewport */
    }

    /* ===== STYLING SIDEBAR (NAVBAR VERTIKAL) ===== */
    .sidebar {
        background-color: var(--sidebar-bg);
        width: 250px; /* Lebar Sidebar */
        padding: 2rem 1.5rem;
        box-shadow: 2px 0 10px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column; /* Menyusun item secara vertikal */
        gap: 2rem;
    }
    
    .logo {
        display: flex;
        align-items: center;
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--red-700);
        gap: 8px;
        text-decoration: none;
        margin-bottom: 1rem;
    }

    .logo i {
        font-size: 1.8rem;
    }

    .nav-links {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .nav-links a {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.8rem 1rem;
        text-decoration: none;
        color: var(--muted);
        font-weight: 500;
        border-radius: 8px;
        transition: background-color 0.3s ease, color 0.3s ease;
    }

    .nav-links a:hover, .nav-links a.active {
        background-color: var(--red-100);
        color: var(--red-700);
    }
    
    .nav-links a.active {
        font-weight: 600;
    }
    
    .profile-section {
        margin-top: auto; /* Mendorong elemen ke bagian bawah sidebar */
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-top: 1px solid var(--red-100);
    }
    
    .profile-pic {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: var(--red-200);
        border: 2px solid var(--red-400);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        color: var(--red-700);
    }
    
    .user-info h4 {
        font-size: 1rem;
        color: var(--text);
    }
    
    .user-info p {
        font-size: 0.8rem;
        color: var(--muted);
    }
    
    /* ===== STYLING KONTEN UTAMA ===== */
    .main-content {
        flex-grow: 1; /* Konten akan mengisi sisa ruang yang tersedia */
        padding: 2rem;
        max-width: calc(100% - 250px); /* Batasi lebar agar tidak melebar */
        margin: 0 auto;
    }

    /* Sisa styling untuk konten halaman (hero, cards, dll) */
    .hero {
        margin-bottom: 2rem;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        align-items: center;
    }

    .hero-text h1 {
        font-size: 2.5rem;
        font-weight: 700;
        color: var(--red-900);
        margin-bottom: 0.5rem;
    }

    .hero-text p {
        color: var(--muted);
        font-size: 1.1rem;
    }

    .status-card {
        background: linear-gradient(135deg, var(--red-600), var(--red-900));
        color: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(229,57,53,.15);
    }

    .status-card h4 {
        font-weight: 600;
        font-size: 1rem;
        margin-bottom: 1rem;
    }

    .status-card-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .status-item {
        background-color: rgba(255, 255, 255, 0.2);
        padding: 1rem;
        border-radius: 8px;
        text-align: center;
    }

    .status-value {
        font-size: 1.5rem;
        font-weight: 700;
    }

    .status-label {
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .status-link {
        display: block;
        text-align: center;
        text-decoration: none;
        color: white;
        background-color: rgba(255, 255, 255, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.3);
        padding: 0.75rem 1rem;
        border-radius: 8px;
        font-weight: 500;
        transition: background-color 0.3s ease;
    }
    
    .status-link:hover {
        background-color: rgba(255, 255, 255, 0.3);
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }

    .section-header h2 {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--red-900);
    }

    .reports-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
    }

    .report-card {
        background-color: var(--card);
        border: 1px solid var(--red-100);
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 10px 30px rgba(229,57,53,.15);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .report-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    }
    
    .report-card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
    }

    .report-title {
        font-weight: 600;
        color: var(--text);
    }

    .report-icon {
        background-color: var(--red-50);
        color: var(--red-700);
        width: 40px;
        height: 40px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.1rem;
    }

    .report-meta {
        color: var(--muted);
        font-size: 0.9rem;
        margin-bottom: 1rem;
    }

    .report-status {
        font-weight: 600;
        font-size: 0.9rem;
    }

    .status-badge.new { color: var(--red-700); }
    .status-badge.process { color: #f1c40f; }
    .status-badge.done { color: #2ecc71; }

    .view-detail {
        text-decoration: none;
        color: var(--red-700);
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: color 0.3s ease;
    }
    
    .view-detail:hover {
        color: var(--red-900);
    }

    @media (max-width: 768px) {
        .main-container {
            flex-direction: column; /* Mengubah tata letak menjadi vertikal untuk mobile */
        }
        .sidebar {
            width: 100%;
            height: auto;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
        }
        .nav-links {
            flex-direction: row;
            gap: 1rem;
        }
        .profile-section {
            display: none;
        }
        .main-content {
            padding: 1rem;
            max-width: 100%;
        }
        .hero {
            grid-template-columns: 1fr;
        }
    }
    </style>
</head>
<body>

    <div class="main-container">
        <div class="sidebar">
            <a href="#" class="logo">
                <i class="fas fa-bullhorn"></i>
                SIGMA
            </a>
            
            <div class="nav-links">
                <a href="beranda.php" class="active"><i class="fas fa-home"></i> Beranda</a>
                <a href="buat_laporan.php"><i class="fas fa-plus-circle"></i> Buat Laporan</a>
                <a href="status.php"><i class="fas fa-tasks"></i> Status Laporan</a>
                <a href="profile.php"><i class="fas fa-user-circle"></i> Profil</a>
            </div>
            
            <div class="profile-section">
                <div class="profile-pic">A</div>
                <div class="user-info">
                    <h4>Akmal Z.U</h4>
                    <p>Pelapor</p>
                </div>
            </div>
        </div>

        <div class="main-content">
            <section class="hero">
                <div class="hero-text">
                    <h1>Halo, Akmal!</h1>
                    <p>Selamat datang di Sistem Identifikasi Gangguan & Masalah.</p>
                </div>
                <div class="status-card">
                    <h4>Status Pengajuan Anda</h4>
                    <div class="status-card-grid">
                        <div class="status-item">
                            <div class="status-value">2</div>
                            <div class="status-label">Laporan Baru</div>
                        </div>
                        <div class="status-item">
                            <div class="status-value">1</div>
                            <div class="status-label">Dalam Proses</div>
                        </div>
                    </div>
                    <a href="status.php" class="status-link">Cek status laporanmu &nbsp; <i class="fas fa-arrow-right"></i></a>
                </div>
            </section>
            
            <section class="recent-reports">
                <div class="section-header">
                    <h2>Laporan Terbaru</h2>
                </div>
                <div class="reports-grid">
                    <div class="report-card">
                        <div class="report-card-header">
                            <h4 class="report-title">Masalah Kipas Angin</h4>
                            <div class="report-icon"><i class="fas fa-bolt"></i></div>
                        </div>
                        <div class="report-meta">
                            <span>Fasilitas</span> - <span>14 Mei 2025</span>
                        </div>
                        <div class="report-status">
                            Status: <span class="status-badge new">Baru</span>
                        </div>
                        <a href="#" class="view-detail">Lihat detail <i class="fas fa-chevron-right"></i></a>
                    </div>
                    
                    <div class="report-card">
                        <div class="report-card-header">
                            <h4 class="report-title">Pipa bocor di lab</h4>
                            <div class="report-icon"><i class="fas fa-faucet-drip"></i></div>
                        </div>
                        <div class="report-meta">
                            <span>Fasilitas</span> - <span>12 Mei 2025</span>
                        </div>
                        <div class="report-status">
                            Status: <span class="status-badge process">Proses</span>
                        </div>
                        <a href="#" class="view-detail">Lihat detail <i class="fas fa-chevron-right"></i></a>
                    </div>
                    
                    <div class="report-card">
                        <div class="report-card-header">
                            <h4 class="report-title">Perundungan di kantin</h4>
                            <div class="report-icon"><i class="fas fa-user-friends"></i></div>
                        </div>
                        <div class="report-meta">
                            <span>Bullying</span> - <span>10 Mei 2025</span>
                        </div>
                        <div class="report-status">
                            Status: <span class="status-badge done">Selesai</span>
                        </div>
                        <a href="#" class="view-detail">Lihat detail <i class="fas fa-chevron-right"></i></a>
                    </div>
                </div>
            </section>
        </div>
    </div>
    
</body>
</html>