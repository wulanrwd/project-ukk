<?php
// Koneksi ke database
include '../inc/koneksi.php';

if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

$id = $_POST['id'];

$sql = "SELECT * FROM laporan WHERE id = $id";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    
    echo "<div class='detail-group'>
            <div class='detail-label'>ID Laporan</div>
            <div class='detail-value'>#" . $row['id'] . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Judul Masalah</div>
            <div class='detail-value'>" . $row['judul'] . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Kategori</div>
            <div class='detail-value'>" . $row['kategori'] . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Deskripsi</div>
            <div class='detail-value full-width'>" . $row['deskripsi'] . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Tanggal Dilaporkan</div>
            <div class='detail-value'>" . date('d M Y', strtotime($row['tanggal_dibuat'])) . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Tanggal Selesai</div>
            <div class='detail-value'>" . date('d M Y', strtotime($row['tanggal_selesai'])) . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Status</div>
            <div class='detail-value'><span class='status-badge " . $row['status'] . "'>";
    if ($row['status'] == 'new') echo "Baru";
    else if ($row['status'] == 'process') echo "Diproses";
    else echo "Selesai";
    echo "</span></div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Divisi</div>
            <div class='detail-value'>" . $row['divisi'] . "</div>
          </div>";
    
    echo "<div class='detail-group'>
            <div class='detail-label'>Petugas</div>
            <div class='detail-value'>" . $row['petugas'] . "</div>
          </div>";
    
    if (!empty($row['foto'])) {
        echo "<div class='detail-group full-width'>
                <div class='detail-label'>Foto</div>
                <div class='detail-value'><img src='" . $row['foto'] . "' style='max-width: 100%; border-radius: 8px;'></div>
              </div>";
    }
}

$conn->close();
?>