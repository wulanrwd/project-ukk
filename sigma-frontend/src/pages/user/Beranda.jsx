import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import api from '../../services/api';

const Beranda = () => {
  const { user } = useOutletContext();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ baru: 0, proses: 0 });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get('/reports');
      const data = response.data;
      setReports(data);
      setStats({
        baru: data.filter(r => r.status === 'pending').length,
        proses: data.filter(r => r.status === 'in_progress').length,
      });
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

  const displayName = user?.name || localStorage.getItem('user_name') || 'Anonim';
  const recentReports = reports.slice(0, 3);

  if (isLoading) {
    return (
      <div className="user-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="beranda-top">
        <div className="beranda-greeting">
          <h1>Halo, {displayName}!</h1>
          <p>Selamat datang di Sistem Identifikasi Gangguan & Masalah</p>
        </div>
        <div className="status-card">
          <h3>Status pengajuan Anda</h3>
          <div className="status-card-numbers">
            <div className="status-number">
              <span className="number">{stats.baru}</span>
              <span className="label">Laporan Baru</span>
            </div>
            <div className="status-number">
              <span className="number">{stats.proses}</span>
              <span className="label">Dalam Proses</span>
            </div>
          </div>
          <Link to="/dashboard/status-tanggapan" className="status-card-link">
            Cek status laporanmu
          </Link>
        </div>
      </div>

      <h3 className="section-title">Laporan Terbaru</h3>
      {recentReports.length === 0 ? (
        <div className="empty-state">
          <h3>Belum ada laporan</h3>
          <p>Mulai dengan membuat pengajuan baru.</p>
        </div>
      ) : (
        <div className="report-cards-grid">
          {recentReports.map((report) => (
            <div key={report.id} className="report-mini-card">
              <h4>{report.title || 'Laporan #' + report.id}</h4>
              <p className="report-meta">{report.category?.name} - {formatDate(report.created_at)}</p>
              <div className="report-status-row">
                <span>Status : <span className={`badge ${getStatusClass(report.status)}`}>{getStatusLabel(report.status)}</span></span>
                <Link to={`/dashboard/reports/${report.id}`} className="report-detail-link">Lihat detail &rsaquo;</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Beranda;
