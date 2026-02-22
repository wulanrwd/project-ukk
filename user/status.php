<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Status Laporan - SIGMA</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
    :root{
        --red-50:#fff5f5; --red-100:#ffe3e3; --red-200:#ffc9c9; --red-300:#ffa8a8;
        --red-400:#ff8787; --red-500:#ff6b6b; --red-600:#fa5252; --red-700:#e03131; --red-800:#c92a2a; --red-900:#a51111;
        --bg:#ffffff; --text:#111827; --muted:#6b7280; --card:#ffffff;
        --sidebar-bg: #f9fafb;
        --radius:18px; --shadow:0 10px 30px rgba(229,57,53,.15);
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

    /* Sisa styling untuk tabel */
    .reports-container {
        background-color: var(--card);
        border: 1px solid var(--red-100);
        border-radius: 12px;
        box-shadow: var(--shadow);
        padding: 2rem;
    }
    
    .reports-container h1 {
        font-size: 2rem;
        font-weight: 700;
        color: var(--red-900);
        margin-bottom: 0.5rem;
    }

    .reports-container p {
        color: var(--muted);
        margin-bottom: 2rem;
    }

    table {
        width: 100%;
        border-collapse: collapse;
    }

    th, td {
        padding: 1rem;
        text-align: left;
        border-bottom: 1px solid var(--red-100); 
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

    /* Responsive Design untuk sidebar */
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
                <a href="status.php" class="active"><i class="fas fa-tasks"></i> Status Laporan</a>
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
        
        <main class="main-content">
            <div class="reports-container">
                <h1>Status Laporan Anda</h1>
                <p>Berikut adalah daftar laporan yang telah Anda ajukan.</p>
                <table>
                    <thead>
                        <tr>
                            <th>ID Laporan</th>
                            <th>Judul Masalah</th>
                            <th>Kategori</th>
                            <th>Tanggal Pengajuan</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#001</td>
                            <td>Masalah Kipas Angin</td>
                            <td>Fasilitas</td>
                            <td>14 Mei 2025</td>
                            <td><span class="status-badge new">Baru</span></td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                            </td>
                        </tr>
                        <tr>
                            <td>#002</td>
                            <td>Pipa bocor di lab</td>
                            <td>Fasilitas</td>
                            <td>12 Mei 2025</td>
                            <td><span class="status-badge process">Proses</span></td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                            </td>
                        </tr>
                        <tr>
                            <td>#003</td>
                            <td>Perundungan di kantin</td>
                            <td>Bullying</td>
                            <td>10 Mei 2025</td>
                            <td><span class="status-badge done">Selesai</span></td>
                            <td>
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </main>
    </div>
</body>
</html>