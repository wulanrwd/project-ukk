<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil - Akmal</title>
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
        line-height: 1.6;
    }

    /* ===== TATA LETAK HALAMAN UTAMA DENGAN FLEXBOX ===== */
    .main-container {
        display: flex;
        min-height: 100vh;
    }

    /* ===== STYLING SIDEBAR (NAVBAR VERTIKAL) ===== */
    .sidebar {
        background-color: var(--sidebar-bg);
        width: 250px;
        padding: 2rem 1.5rem;
        box-shadow: 2px 0 10px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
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
        margin-top: auto;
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
        flex-grow: 1;
        padding: 2rem;
        max-width: calc(100% - 250px);
        margin: 0 auto;
    }
    
    /* CSS Halaman Profil */
    .profile-page {
        max-width: none; /* Atur ulang agar mengisi main-content */
        margin: 0; /* Atur ulang agar mengisi main-content */
    }

    .profile-container {
        background-color: var(--card);
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        padding: 2rem;
        text-align: center;
    }

    .profile-header {
        margin-bottom: 2rem;
    }

    .profile-name {
        font-size: 2rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--text);
    }

    .profile-role {
        font-size: 1rem;
        color: var(--muted);
        font-weight: 500;
        text-transform: capitalize;
    }
    
    .profile-pic-large {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background-color: var(--red-200);
        border: 4px solid var(--red-400);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        font-weight: 600;
        color: var(--red-700);
        margin: 0 auto 1rem;
    }
    
    .profile-info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
    }

    .info-card {
        background-color: var(--red-50);
        border: 1px solid var(--red-100);
        padding: 1.5rem;
        border-radius: 12px;
        text-align: left;
    }

    .info-card h4 {
        font-size: 0.9rem;
        color: var(--muted);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 0.5rem;
    }
    
    .info-card p {
        font-size: 1rem;
        font-weight: 500;
        color: var(--text);
    }

    .recent-reports {
        margin-top: 2rem;
        text-align: left;
    }

    .recent-reports h2 {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--red-900);
        margin-bottom: 1rem;
    }

    .reports-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .report-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background-color: var(--red-50);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        border-left: 4px solid var(--red-700);
    }
    
    .report-title-link {
        font-weight: 500;
        color: var(--text);
        text-decoration: none;
        transition: color 0.3s ease;
    }

    .report-title-link:hover {
        color: var(--red-700);
    }
    
    .status-badge {
        font-size: 0.8rem;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        font-weight: 500;
        text-transform: capitalize;
    }

    .status-badge.baru {
        background-color: var(--red-100);
        color: var(--red-700);
    }
    
    .status-badge.diproses {
        background-color: #fcf8e3;
        color: #8a6d3b;
    }

    .status-badge.selesai {
        background-color: #dff0d8;
        color: #3c763d;
    }

    .logout-btn {
        margin-top: 2rem;
        padding: 0.75rem 2rem;
        border: 2px solid var(--red-700);
        background-color: transparent;
        color: var(--red-700);
        font-weight: 600;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .logout-btn:hover {
        background-color: var(--red-700);
        color: var(--card);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .main-container {
            flex-direction: column;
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
    }
    </style>
</head>
<body>

    <div class="main-container">
        <div class="sidebar">
            <a href="indegs.php" class="logo">
                <i class="fas fa-bullhorn"></i>
                SIGMA
            </a>
            <div class="nav-links">
                <a href="beranda.php"><i class="fas fa-home"></i> Beranda</a>
                <a href="buat_laporan.php"><i class="fas fa-plus-circle"></i> Buat Laporan</a>
                <a href="status.php"><i class="fas fa-tasks"></i> Status Laporan</a>
                <a href="profile.php" class="active"><i class="fas fa-user-circle"></i> Profil</a>
            </div>
            <div class="profile-section">
                <div class="profile-pic">A</div>
                <div class="user-info">
                    <h4>Akmal Z.U</h4>
                    <p>Pelapor</p>
                </div>
            </div>
        </div>
        
        <main class="main-content">
            <div class="profile-page">
                <div class="profile-container">
                    <div class="profile-header">
                        <div class="profile-pic-large">A</div>
                        <h1 class="profile-name">Akmal Z.U</h1>
                        <p class="profile-role">Pelapor</p>
                    </div>
                    
                    <div class="profile-info">
                        <div class="info-card">
                            <h4>NIP / NISN</h4>
                            <p>123456789</p>
                        </div>
                        <div class="info-card">
                            <h4>Email</h4>
                            <p>akmal@sekolah.sch.id</p>
                        </div>
                        <div class="info-card">
                            <h4>Jumlah Laporan</h4>
                            <p>5</p>
                        </div>
                        <div class="info-card">
                            <h4>Laporan Selesai</h4>
                            <p>3</p>
                        </div>
                    </div>
                    
                    <div class="recent-reports">
                        <h2>Laporan Terbaru</h2>
                        <div class="reports-list">
                            <div class="report-item">
                                <span><a href="#" class="report-title-link">Masalah Kipas Angin</a></span>
                                <span class="status-badge baru">Baru</span>
                            </div>
                            <div class="report-item">
                                <span><a href="#" class="report-title-link">Pipa bocor di lab</a></span>
                                <span class="status-badge diproses">Diproses</span>
                            </div>
                            <div class="report-item">
                                <span><a href="#" class="report-title-link">Perundungan di kantin</a></span>
                                <span class="status-badge selesai">Selesai</span>
                            </div>
                        </div>
                    </div>

                    <button class="logout-btn">
                        <i class="fas fa-sign-out-alt"></i> Keluar
                    </button>
                </div>
            </div>
        </main>
    </div>
</body>
</html>