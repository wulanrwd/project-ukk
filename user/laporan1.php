
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buat Laporan - SIGMA</title>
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
    
    /* Sisa styling untuk form */
    .report-form-container {
        background-color: var(--card);
        border: 1px solid var(--red-100);
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(229,57,53,.15);
        padding: 2rem;
    }
    
    .report-form-container h1 {
        font-size: 2rem;
        font-weight: 700;
        color: var(--red-900);
        margin-bottom: 0.5rem;
    }

    .report-form-container p {
        color: var(--muted);
        margin-bottom: 2rem;
    }

    .form-group {
        margin-bottom: 1.5rem;
    }

    .form-group label {
        display: block;
        font-weight: 500;
        margin-bottom: 0.5rem;
        color: var(--red-900);
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 100%;
        padding: 0.8rem;
        border: 1px solid var(--red-200);
        border-radius: 8px;
        background-color: var(--red-50);
        color: var(--text);
        transition: border-color 0.3s ease;
    }

    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none;
        border-color: var(--red-700);
        box-shadow: 0 0 0 3px rgba(224, 49, 49, 0.2);
    }

    .form-actions {
        display: flex;
        justify-content: flex-end;
        margin-top: 2rem;
    }

    .btn {
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-block;
        text-align: center;
    }

    .btn-primary {
        background-color: var(--red-700);
        color: white;
        border: none;
    }

    .btn-primary:hover {
        background-color: var(--red-900);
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
            <a href="index.php" class="logo">
                <i class="fas fa-bullhorn"></i>
                SIGMA
            </a>
            <div class="nav-links">
                <a href="beranda.php"><i class="fas fa-home"></i> Beranda</a>
                <a href="buat_laporan.php" class="active"><i class="fas fa-plus-circle"></i> Buat Laporan</a>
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
        
        <main class="main-content">
            <div class="report-form-container">
                <h1>Buat Laporan Baru</h1>
                <p>Silakan isi formulir di bawah ini untuk melaporkan masalah.</p>
                <form action="" method="POST" enctype="multipart/form-data">
                    <div class="form-group">
                        <label for="judul">Judul Masalah</label>
                        <input type="text" id="judul" name="judul_masalah" placeholder="Contoh: Lampu di kelas 10B mati" required>
                    </div>
                    <div class="form-group">
                        <label for="jenis">Jenis Laporan</label>
                        <select id="jenis" name="jenis_laporan" required>
                            <option value="">Pilih Jenis Laporan</option>
                            <option value="Fasilitas">Fasilitas</option>
                            <option value="Ketertiban">Ketertiban</option>
                            <option value="Bullying">Bullying</option>
                            <option value="Lainnya">Lainnya</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="deskripsi">Deskripsi Lengkap</label>
                        <textarea id="deskripsi" name="deskripsi" rows="5" placeholder="Jelaskan masalah secara rinci" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="bukti">Lampirkan Bukti (opsional)</label>
                        <input type="file" id="bukti" name="bukti" accept="image/*,video/*">
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Kirim Laporan</button>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>


