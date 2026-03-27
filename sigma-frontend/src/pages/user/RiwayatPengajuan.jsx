import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import api from '../../services/api';

const RiwayatPengajuan = () => {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get('/reports');
      setReports(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    const map = { pending: 'Baru', in_progress: 'Diproses', resolved: 'Selesai', rejected: 'Ditolak' };
    return map[status] || status;
  };

  const getStatusClass = (status) => {
    const map = { pending: 'badge-baru', in_progress: 'badge-proses', resolved: 'badge-selesai', rejected: 'badge-ditolak' };
    return map[status] || 'badge-baru';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  if (isLoading) {
    return (
      <div className="user-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>Riwayat Pengajuan</h2>
        <p>Berikut adalah seluruh riwayat laporan yang pernah Anda ajukan.</p>
      </div>

      {reports.length === 0 ? (
        <div className="empty-state">
          <h3>Belum ada riwayat</h3>
          <p>Anda belum pernah membuat pengajuan.</p>
        </div>
      ) : (
        <div className="table-card">
          <table className="user-table">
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
              {reports.map((report, idx) => (
                <tr key={report.id}>
                  <td>#{String(idx + 1).padStart(3, '0')}</td>
                  <td>{report.title || 'Laporan #' + report.id}</td>
                  <td>{report.category?.name || '-'}</td>
                  <td>{formatDate(report.created_at)}</td>
                  <td>
                    <span className={`badge ${getStatusClass(report.status)}`}>
                      {getStatusLabel(report.status)}
                    </span>
                  </td>
                  <td>
                    <Link to={`/dashboard/reports/${report.id}`} className="action-btn" title="Lihat Detail">
                      <Eye size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RiwayatPengajuan;
