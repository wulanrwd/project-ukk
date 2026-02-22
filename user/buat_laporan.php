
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
        --success: #10b981;
        --error: #ef4444;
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
        width: 280px;
        padding: 2rem 1.5rem;
        box-shadow: 2px 0 10px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        gap: 2rem;
        position: fixed;
        height: 100vh;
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
        transition: all 0.3s ease;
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
        width: 45px;
        height: 45px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--red-400), var(--red-600));
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        color: white;
        font-size: 1.2rem;
    }
    
    .user-info h4 {
        font-size: 1rem;
        color: var(--text);
        margin-bottom: 0.2rem;
    }
    
    .user-info p {
        font-size: 0.8rem;
        color: var(--muted);
    }
    
    /* ===== STYLING KONTEN UTAMA ===== */
    .main-content {
        flex-grow: 1;
        padding: 2rem;
        margin-left: 280px;
        width: calc(100% - 280px);
    }
    
    /* Notifikasi */
    .notification {
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        font-weight: 500;
    }
    
    .notification.success {
        background-color: rgba(16, 185, 129, 0.1);
        color: var(--success);
        border: 1px solid rgba(16, 185, 129, 0.2);
    }
    
    .notification.error {
        background-color: rgba(239, 68, 68, 0.1);
        color: var(--error);
        border: 1px solid rgba(239, 68, 68, 0.2);
    }
    
    /* Form Container */
    .report-form-container {
        background-color: var(--card);
        border: 1px solid var(--red-100);
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(229,57,53,.15);
        padding: 2.5rem;
        max-width: 800px;
        margin: 0 auto;
    }
    
    .report-form-container h1 {
        font-size: 2.2rem;
        font-weight: 700;
        color: var(--red-900);
        margin-bottom: 0.5rem;
    }

    .report-form-container > p {
        color: var(--muted);
        margin-bottom: 2rem;
        font-size: 1.1rem;
    }

    .form-group {
        margin-bottom: 1.8rem;
    }

    .form-group label {
        display: block;
        font-weight: 600;
        margin-bottom: 0.8rem;
        color: var(--red-800);
        font-size: 1rem;
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 100%;
        padding: 1rem;
        border: 2px solid var(--red-200);
        border-radius: 10px;
        background-color: var(--red-50);
        color: var(--text);
        transition: all 0.3s ease;
        font-family: 'Poppins', sans-serif;
        font-size: 1rem;
    }

    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none;
        border-color: var(--red-500);
        box-shadow: 0 0 0 3px rgba(224, 49, 49, 0.2);
        background-color: white;
    }

    .form-group textarea {
        min-height: 150px;
        resize: vertical;
    }
    
    .file-upload {
        position: relative;
        display: inline-block;
        width: 100%;
    }
    
    .file-upload-label {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        border: 2px dashed var(--red-300);
        border-radius: 10px;
        background-color: var(--red-50);
        cursor: pointer;
        transition: all 0.3s ease;
        text-align: center;
    }
    
    .file-upload-label:hover {
        border-color: var(--red-500);
        background-color: var(--red-100);
    }
    
    .file-upload-label i {
        font-size: 2.5rem;
        color: var(--red-500);
        margin-bottom: 1rem;
    }
    
    .file-upload-label span {
        color: var(--muted);
        font-weight: 500;
    }
    
    .file-upload-label .file-name {
        margin-top: 0.5rem;
        color: var(--red-700);
        font-weight: 600;
    }
    
    .file-upload input[type="file"] {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        opacity: 0;
        cursor: pointer;
    }
    
    .file-info {
        margin-top: 0.5rem;
        font-size: 0.85rem;
        color: var(--muted);
    }

    .form-actions {
        display: flex;
        justify-content: flex-end;
        margin-top: 2.5rem;
        gap: 1rem;
    }

    .btn {
        padding: 1rem 2rem;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 1rem;
        border: none;
    }

    .btn-primary {
        background: linear-gradient(135deg, var(--red-600), var(--red-800));
        color: white;
        box-shadow: 0 4px 12px rgba(224, 49, 49, 0.3);
    }

    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(224, 49, 49, 0.4);
    }
    
    .btn-secondary {
        background-color: var(--red-100);
        color: var(--red-700);
    }
    
    .btn-secondary:hover {
        background-color: var(--red-200);
    }
    
    /* Responsive Design */
    @media (max-width: 1024px) {
        .sidebar {
            width: 240px;
        }
        .main-content {
            margin-left: 240px;
            width: calc(100% - 240px);
        }
    }
    
    @media (max-width: 768px) {
        .main-container {
            flex-direction: column;
        }
        .sidebar {
            width: 100%;
            height: auto;
            position: relative;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            gap: 1rem;
        }
        .nav-links {
            flex-direction: row;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .nav-links a {
            padding: 0.5rem 0.8rem;
            font-size: 0.9rem;
        }
        .profile-section {
            display: none;
        }
        .main-content {
            padding: 1.5rem;
            margin-left: 0;
            width: 100%;
        }
        .report-form-container {
            padding: 1.5rem;
        }
    }
    
    @media (max-width: 576px) {
        .sidebar {
            flex-direction: column;
            gap: 1rem;
        }
        .nav-links {
            justify-content: center;
        }
        .form-actions {
            flex-direction: column;
        }
        .btn {
            width: 100%;
            justify-content: center;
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
                <a href="logout.php"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
            <div class="profile-section">
                <div class="profile-pic"><?= substr($user_nama, 0, 1) ?></div>
                <div class="user-info">
                    <h4><?= htmlspecialchars($user_nama) ?></h4>
                    <p><?= ucfirst($user_role) ?></p>
                </div>
            </div>
        </div>
        
        <main class="main-content">
            <div class="report-form-container">
                <h1>Buat Laporan Baru</h1>
                <p>Silakan isi formulir di bawah ini untuk melaporkan masalah yang Anda temui.</p>
                
                <?php if (!empty($pesan_sukses)): ?>
                    <div class="notification success">
                        <i class="fas fa-check-circle"></i> <?= $pesan_sukses ?>
                    </div>
                <?php endif; ?>
                
                <?php if (!empty($pesan_error)): ?>
                    <div class="notification error">
                        <i class="fas fa-exclamation-circle"></i> <?= $pesan_error ?>
                    </div>
                <?php endif; ?>
                
                <form action="" method="POST" enctype="multipart/form-data">
                    <div class="form-group">
                        <label for="judul">Judul Masalah *</label>
                        <input type="text" id="judul" name="judul_masalah" 
                               placeholder="Contoh: Lampu di kelas 10B mati" 
                               value="<?= isset($_POST['judul_masalah']) ? htmlspecialchars($_POST['judul_masalah']) : '' ?>" 
                               required>
                    </div>
                    
                    <div class="form-group">
                        <label for="jenis">Jenis Laporan *</label>
                        <select id="jenis" name="jenis_laporan" required>
                            <option value="">Pilih Jenis Laporan</option>
                            <option value="Fasilitas" <?= (isset($_POST['jenis_laporan']) && $_POST['jenis_laporan'] == 'Fasilitas') ? 'selected' : '' ?>>Fasilitas</option>
                            <option value="Ketertiban" <?= (isset($_POST['jenis_laporan']) && $_POST['jenis_laporan'] == 'Ketertiban') ? 'selected' : '' ?>>Ketertiban</option>
                            <option value="Bullying" <?= (isset($_POST['jenis_laporan']) && $_POST['jenis_laporan'] == 'Bullying') ? 'selected' : '' ?>>Bullying</option>
                            <option value="Lainnya" <?= (isset($_POST['jenis_laporan']) && $_POST['jenis_laporan'] == 'Lainnya') ? 'selected' : '' ?>>Lainnya</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="deskripsi">Deskripsi Lengkap *</label>
                        <textarea id="deskripsi" name="deskripsi" rows="5" 
                                  placeholder="Jelaskan masalah secara rinci: lokasi, waktu kejadian, dan dampaknya..." 
                                  required><?= isset($_POST['deskripsi']) ? htmlspecialchars($_POST['deskripsi']) : '' ?></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="bukti">Lampirkan Bukti (opsional)</label>
                        <div class="file-upload">
                            <label class="file-upload-label" for="bukti">
                                <i class="fas fa-cloud-upload-alt"></i>
                                <span>Klik untuk mengupload bukti foto/dokumen</span>
                                <span class="file-name" id="file-name">Belum ada file dipilih</span>
                            </label>
                            <input type="file" id="bukti" name="bukti" accept="image/*,.pdf,.doc,.docx">
                        </div>
                        <div class="file-info">
                            Format yang didukung: JPG, PNG, GIF, PDF, DOC, DOCX. Maksimal 5MB.
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i> Kirim Laporan
                        </button>
                    </div>
                </form>
            </div>
        </main>
    </div>

    <script>
        // Menampilkan nama file yang dipilih
        document.getElementById('bukti').addEventListener('change', function(e) {
            const fileName = e.target.files[0] ? e.target.files[0].name : 'Belum ada file dipilih';
            document.getElementById('file-name').textContent = fileName;
        });
        
        // Validasi form sebelum submit
        document.querySelector('form').addEventListener('submit', function(e) {
            const judul = document.getElementById('judul').value.trim();
            const jenis = document.getElementById('jenis').value;
            const deskripsi = document.getElementById('deskripsi').value.trim();
            
            if (!judul || !jenis || !deskripsi) {
                e.preventDefault();
                alert('Harap isi semua field yang wajib diisi!');
                return false;
            }
            
            if (deskripsi.length < 10) {
                e.preventDefault();
                alert('Deskripsi harus minimal 10 karakter!');
                return false;
            }
        });
    </script>
</body>
</html>