<?php
// Koneksi ke database
$conn = new mysqli("localhost", "username", "password", "nama_database");

if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Ambil parameter filter
$status = $_POST['status'] ?? '';
$category = $_POST['category'] ?? '';
$fromDate = $_POST['fromDate'] ?? '';
$toDate = $_POST['toDate'] ?? '';
$search = $_POST['search'] ?? '';

// Bangun query berdasarkan filter
$sql = "SELECT * FROM laporan WHERE status = 'done'";

if (!empty($status)) {
    $sql .= " AND status = '$status'";
}

if (!empty($category)) {
    $sql .= " AND kategori = '$category'";
}

if (!empty($fromDate)) {
    $sql .= " AND tanggal_selesai >= '$fromDate'";
}

if (!empty($toDate)) {
    $sql .= " AND tanggal_selesai <= '$toDate'";
}

if (!empty($search)) {
    $sql .= " AND (judul LIKE '%$search%' OR deskripsi LIKE '%$search%')";
}

$sql .= " ORDER BY tanggal_selesai DESC";

$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>#" . $row['id'] . "</td>";
        echo "<td>" . $row['judul'] . "</td>";
        echo "<td>" . $row['kategori'] . "</td>";
        echo "<td>" . date('d M Y', strtotime($row['tanggal_selesai'])) . "</td>";
        
        echo "<td><span class='status-badge " . $row['status'] . "'>";
        if ($row['status'] == 'new') echo "Baru";
        else if ($row['status'] == 'process') echo "Diproses";
        else echo "Selesai";
        echo "</span></td>";
        
        echo "<td>" . $row['divisi'] . "</td>";
        echo "<td>
            <button class='action-btn view' data-id='" . $row['id'] . "'><i class='fas fa-eye'></i></button>
            <button class='action-btn archive' data-id='" . $row['id'] . "'><i class='fas fa-archive'></i></button>
        </td>";
        echo "</tr>";
    }
} else {
    echo "<tr><td colspan='7' style='text-align: center;'>Tidak ada data laporan yang sesuai dengan filter</td></tr>";
}

$conn->close();
?>