<?php
include "../inc/koneksi.php";
// session_start();

// // Cek apakah user sudah login sebagai petugas
// if (!isset($_SESSION['id_petugas']) || $_SESSION['level'] != 'admin') {
//     header("Location: ../login.php");
//     exit();
// }

// Query untuk mengambil data pengajuan dengan informasi lebih lengkap
$where_clause = "";
$status_filter = isset($_GET['status']) ? $_GET['status'] : 'all';

if ($status_filter != 'all') {
    $where_clause = " WHERE p.status = '$status_filter'";
}

// Hitung total data
$count_query = "SELECT COUNT(*) as total FROM pengaduan p $where_clause";
$count_result = mysqli_query($config, $count_query);
$total_data = mysqli_fetch_assoc($count_result)['total'];

// Pagination
$limit = 10;
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$offset = ($page - 1) * $limit;

$query = "SELECT p.*, u.nama, u.no_induk 
          FROM pengaduan p 
          INNER JOIN user u ON p.no_induk = u.no_induk 
          $where_clause 
          ORDER BY p.tgl_pengaduan DESC 
          LIMIT $offset, $limit";
$result = mysqli_query($config, $query);

// Hitung total halaman
$total_pages = ceil($total_data / $limit);

// Proses verifikasi laporan
if (isset($_POST['verifikasi'])) {
    $id_pengaduan = $_POST['id_pengaduan'];
    $status = $_POST['status'];
    
    $update_query = "UPDATE pengaduan SET status = '$status' WHERE id_pengaduan = '$id_pengaduan'";
    if (mysqli_query($config, $update_query)) {
        $_SESSION['success'] = "Status laporan berhasil diperbarui";
    } else {
        $_SESSION['error'] = "Gagal memperbarui status laporan";
    }
    header("Location: pengajuan_masuk.php");
    exit();
}

// Proses pemberian tanggapan
if (isset($_POST['beri_tanggapan'])) {
    $id_pengaduan = $_POST['id_pengaduan'];
    $tanggapan = mysqli_real_escape_string($config, $_POST['tanggapan']);
    $id_petugas = $_SESSION['id_petugas'];
    $tgl_tanggapan = date('Y-m-d H:i:s');
    
    // Update status pengaduan
    $update_pengaduan = "UPDATE pengaduan SET status = 'selesai' WHERE id_pengaduan = '$id_pengaduan'";
    mysqli_query($config, $update_pengaduan);
    
    // Insert tanggapan
    $insert_tanggapan = "INSERT INTO tanggapan (id_pengaduan, tgl_tanggapan, tanggapan, id_petugas) 
                         VALUES ('$id_pengaduan', '$tgl_tanggapan', '$tanggapan', '$id_petugas')";
    
    if (mysqli_query($config, $insert_tanggapan)) {
        $_SESSION['success'] = "Tanggapan berhasil ditambahkan";
    } else {
        $_SESSION['error'] = "Gagal menambahkan tanggapan";
    }
    header("Location: pengajuan_masuk.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pengajuan Masuk - SIGMA</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
    :root{
      --red-50:#fff5f5; --red-100:#ffe3e3; --red-200:#ffc9c9; --red-300:#ffa8a8;
      --red-400:#ff8787; --red-500:#ff6b6b; --red-600:#fa5252; --red-700:#e03131; --red-800:#c92a2a; --red-900:#a51111;
      --bg:#ffffff; --text:#111827; --muted:#6b7280; --card:#ffffff; --line:#f1f5f9;
      --radius:18px; --shadow:0 10px 30px rgba(229,57,53,.15);
      --sidebar-width: 280px;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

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

    /* Sidebar Styles */
    .sidebar { 
        width: var(--sidebar-width); 
        background: var(--card); 
        box-shadow: 2px 0 10px rgba(0,0,0,0.05); 
        display: flex; 
        flex-direction: column; 
        z-index: 10; 
        position: fixed;
        height: 100vh;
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
        text-decoration: none; 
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
        margin-top: auto;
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
        flex-wrap: wrap;
        gap: 1rem;
    }

    .filter-options .status-buttons {
        display: flex;
        gap: 0.5rem;
    }

    .filter-options .status-buttons a {
        padding: 0.5rem 1rem;
        border: 1px solid var(--red-200);
        border-radius: 20px;
        background-color: transparent;
        color: var(--muted);
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
        text-decoration: none;
    }

    .filter-options .status-buttons a:hover,
    .filter-options .status-buttons a.active {
        background-color: var(--red-700);
        color: white;
        border-color: var(--red-700);
    }

    .table-responsive {
        overflow-x: auto;
        width: 100%;
    }

    table { 
        width: 100%; 
        border-collapse: collapse; 
        margin-bottom: 1rem;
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
        white-space: nowrap;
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

    .action-buttons {
        display: flex;
        gap: 0.5rem;
    }

    .action-btn { 
        width: 36px; 
        height: 36px; 
        border: none; 
        border-radius: 8px; 
        background-color: transparent; 
        color: var(--muted); 
        cursor: pointer; 
        transition: all 0.3s ease; 
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
    }

    .action-btn:hover { 
        transform: translateY(-2px);
    }

    .action-btn.view { 
        background-color: rgba(59, 130, 246, 0.1); 
        color: #3b82f6; 
    }

    .action-btn.view:hover { 
        background-color: #3b82f6; 
        color: white; 
    }

    .action-btn.process { 
        background-color: rgba(34, 197, 94, 0.1); 
        color: #22c55e; 
    }

    .action-btn.process:hover { 
        background-color: #22c55e; 
        color: white; 
    }

    .action-btn.delete { 
        background-color: rgba(239, 68, 68, 0.1); 
        color: #ef4444; 
    }

    .action-btn.delete:hover { 
        background-color: #ef4444; 
        color: white; 
    }

    /* Modal Styles */
    .modal {
        display: none;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
        background-color: rgba(0, 0, 0, 0.5);
        animation: fadeIn 0.3s;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    .modal-content {
        background-color: var(--card);
        margin: 5% auto;
        padding: 0;
        border-radius: 12px;
        width: 90%;
        max-width: 700px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s;
        overflow: hidden;
    }

    @keyframes slideIn {
        from { transform: translateY(-50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    .modal-header {
        padding: 1.5rem;
        border-bottom: 1px solid var(--line);
        display: flex;
        justify-content: space-between;
        align-items: center;
        background-color: var(--red-50);
    }

    .modal-header h2 {
        font-size: 1.5rem;
        color: var(--red-800);
        margin: 0;
    }

    .close {
        color: var(--muted);
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .close:hover {
        color: var(--red-700);
    }

    .modal-body {
        padding: 1.5rem;
    }

    .detail-item {
        margin-bottom: 1.5rem;
    }

    .detail-item h3 {
        font-size: 0.9rem;
        color: var(--muted);
        margin-bottom: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .detail-item p {
        font-size: 1rem;
        color: var(--text);
        line-height: 1.6;
        margin: 0;
    }

    .photo-container {
        margin-top: 1rem;
        text-align: center;
    }

    .photo-container img {
        max-width: 100%;
        max-height: 300px;
        border-radius: 8px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        border: 1px solid var(--line);
    }

    .no-photo {
        padding: 2rem;
        text-align: center;
        color: var(--muted);
        background-color: var(--red-50);
        border-radius: 8px;
        border: 1px dashed var(--red-200);
    }

    .modal-footer {
        padding: 1rem 1.5rem;
        border-top: 1px solid var(--line);
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
    }

    .btn {
        padding: 0.6rem 1.2rem;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s ease;
    }

    .btn-secondary {
        background-color: var(--red-100);
        color: var(--red-700);
    }

    .btn-secondary:hover {
        background-color: var(--red-200);
    }

    .btn-primary {
        background-color: var(--red-700);
        color: white;
    }

    .btn-primary:hover {
        background-color: var(--red-800);
    }

    .pagination {
        display: flex;
        justify-content: center;
        margin-top: 2rem;
        gap: 0.5rem;
    }

    .pagination a {
        padding: 0.5rem 1rem;
        border: 1px solid var(--red-200);
        border-radius: 6px;
        color: var(--muted);
        text-decoration: none;
        transition: all 0.3s ease;
    }

    .pagination a:hover,
    .pagination a.active {
        background-color: var(--red-700);
        color: white;
        border-color: var(--red-700);
    }

    .no-data {
        text-align: center;
        padding: 2rem;
        color: var(--muted);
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
        .filter-options {
            flex-direction: column;
            align-items: flex-start;
        }
        th, td {
            padding: 0.5rem;
        }
        .modal-content {
            width: 95%;
            margin: 10% auto;
        }
    }

    @media (max-width: 576px) {
        .main-content { 
            padding: 1rem; 
        }
        .card-list {
            padding: 1rem;
        }
        .action-buttons {
            flex-direction: column;
        }
        .action-btn {
            width: 32px;
            height: 32px;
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
                    <li><a href="dash.php"><i class="fas fa-home"></i><span>Dashboard</span></a></li>
                    <li class="active"><a href="pengajuan_masuk.php"><i class="fas fa-file-alt"></i><span>Pengajuan Masuk</span></a></li>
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
                <h1>Pengajuan Masuk</h1>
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
                <div class="filter-options">
                    <div class="status-buttons">
                        <a href="?status=all" class="<?= $status_filter == 'all' ? 'active' : '' ?>">Semua (<?= $total_data ?>)</a>
                        <a href="?status=proses" class="<?= $status_filter == 'proses' ? 'active' : '' ?>">Proses</a>
                        <a href="?status=selesai" class="<?= $status_filter == 'selesai' ? 'active' : '' ?>">Selesai</a>
                    </div>
                </div>
                
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Judul Laporan</th>
                                <th>Pelapor</th>
                                <th>Tanggal</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if(mysqli_num_rows($result) > 0): ?>
                                <?php while($data = mysqli_fetch_array($result)): ?>
                                    <tr>
                                        <td>#<?= $data['id_pengaduan'] ?></td>
                                        <td><?= htmlspecialchars($data['judul_pengaduan']) ?></td>
                                        <td><?= htmlspecialchars($data['nama']) ?></td>
                                        <td><?= date('d M Y', strtotime($data['tgl_pengaduan'])) ?></td>
                                        <td>
                                            <?php 
                                            if($data['status'] == 'proses') {
                                                echo '<span class="status-badge process">Proses</span>';
                                            } elseif($data['status'] == 'selesai') {
                                                echo '<span class="status-badge done">Selesai</span>';
                                            } else {
                                                echo '<span class="status-badge new">Baru</span>';
                                            }
                                            ?>
                                        </td>
                                        <td>
                                            <div class="action-buttons">
                                                <button class="action-btn view" onclick="showDetail(<?= $data['id_pengaduan'] ?>)" title="Lihat Detail">
                                                    <i class="fas fa-eye"></i>
                                                </button>
                                                <a href="proses_laporan.php?id=<?= $data['id_pengaduan'] ?>" class="action-btn process" title="Proses Laporan">
                                                    <i class="fas fa-check"></i>
                                                </a>
                                                <a href="hapus_laporan.php?id=<?= $data['id_pengaduan'] ?>" class="action-btn delete" title="Hapus Laporan" onclick="return confirm('Apakah Anda yakin ingin menghapus laporan ini?')">
                                                    <i class="fas fa-times"></i>
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                <?php endwhile; ?>
                            <?php else: ?>
                                <tr>
                                    <td colspan="6" class="no-data">
                                        <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                                        <p>Tidak ada pengajuan masuk</p>
                                    </td>
                                </tr>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>

                <?php if($total_pages > 1): ?>
                <div class="pagination">
                    <?php if($page > 1): ?>
                        <a href="?status=<?= $status_filter ?>&page=<?= $page-1 ?>">&laquo;</a>
                    <?php endif; ?>

                    <?php for($i = 1; $i <= $total_pages; $i++): ?>
                        <a href="?status=<?= $status_filter ?>&page=<?= $i ?>" class="<?= $i == $page ? 'active' : '' ?>"><?= $i ?></a>
                    <?php endfor; ?>

                    <?php if($page < $total_pages): ?>
                        <a href="?status=<?= $status_filter ?>&page=<?= $page+1 ?>">&raquo;</a>
                    <?php endif; ?>
                </div>
                <?php endif; ?>
            </section>
        </main>
    </div>

    <!-- Modal Detail -->
    <div id="detailModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Detail Pengajuan</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="detail-item">
                    <h3>ID Laporan</h3>
                    <p id="modal-id">-</p>
                </div>
                <div class="detail-item">
                    <h3>Judul Laporan</h3>
                    <p id="modal-judul">-</p>
                </div>
                <div class="detail-item">
                    <h3>Pelapor</h3>
                    <p id="modal-pelapor">-</p>
                </div>
                <div class="detail-item">
                    <h3>Tanggal Pengajuan</h3>
                    <p id="modal-tanggal">-</p>
                </div>
                <div class="detail-item">
                    <h3>Status</h3>
                    <p id="modal-status">-</p>
                </div>
                <div class="detail-item">
                    <h3>Isi Laporan</h3>
                    <p id="modal-isi">-</p>
                </div>
                <div class="detail-item">
                    <h3>Bukti Foto</h3>
                    <div class="photo-container" id="modal-foto">
                        <div class="no-photo">
                            <i class="fas fa-image" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                            <p>Tidak ada foto</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" id="closeModal">Tutup</button>
                <button type="button" class="btn btn-primary" onclick="processReport()">Proses Laporan</button>
            </div>
        </div>
    </div>

    <script>
        // Fungsi pencarian sederhana
        document.querySelector('.search-box input').addEventListener('keyup', function() {
            const searchText = this.value.toLowerCase();
            const rows = document.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchText)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });

        // Modal functionality
        const modal = document.getElementById("detailModal");
        const span = document.getElementsByClassName("close")[0];
        const closeBtn = document.getElementById("closeModal");

        span.onclick = function() {
            modal.style.display = "none";
        }

        closeBtn.onclick = function() {
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }

        // Fungsi untuk menampilkan detail pengajuan
        function showDetail(id) {
            // Dalam implementasi nyata, Anda akan mengambil data dari server
            // Berikut contoh data dummy untuk demonstrasi
            const reportData = {
                id: id,
                judul: `Laporan Fasilitas Rusak #${id}`,
                pelapor: `Nama Pelapor ${id}`,
                tanggal: '12 Mei 2025',
                status: id % 3 === 0 ? 'Selesai' : (id % 2 === 0 ? 'Proses' : 'Baru'),
                isi: `Ini adalah isi laporan lengkap untuk pengajuan dengan ID ${id}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
                foto: id % 4 === 0 ? 'https://via.placeholder.com/600x400?text=Bukti+Foto' : null
            };

            // Isi modal dengan data
            document.getElementById('modal-id').textContent = `#${reportData.id}`;
            document.getElementById('modal-judul').textContent = reportData.judul;
            document.getElementById('modal-pelapor').textContent = reportData.pelapor;
            document.getElementById('modal-tanggal').textContent = reportData.tanggal;
            
            // Set status dengan badge
            let statusHTML = '';
            if (reportData.status === 'Baru') {
                statusHTML = '<span class="status-badge new">Baru</span>';
            } else if (reportData.status === 'Proses') {
                statusHTML = '<span class="status-badge process">Proses</span>';
            } else {
                statusHTML = '<span class="status-badge done">Selesai</span>';
            }
            document.getElementById('modal-status').innerHTML = statusHTML;
            
            document.getElementById('modal-isi').textContent = reportData.isi;
            
            // Set foto atau tampilkan pesan tidak ada foto
            const fotoContainer = document.getElementById('modal-foto');
            if (reportData.foto) {
                fotoContainer.innerHTML = `<img src="${reportData.foto}" alt="Bukti Foto">`;
            } else {
                fotoContainer.innerHTML = `
                    <div class="no-photo">
                        <i class="fas fa-image" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                        <p>Tidak ada foto</p>
                    </div>
                `;
            }

            // Tampilkan modal
            modal.style.display = "block";
        }

        function processReport() {
            const id = document.getElementById('modal-id').textContent.replace('#', '');
            window.location.href = `proses_laporan.php?id=${id}`;
        }
    </script>
</body>
</html>