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
          
          {user && user.status !== 'verified' && (
            <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 rounded-md text-sm mb-4">
              <div className="flex items-center font-bold mb-1">
                <svg className="w-5 h-5 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Perhatian: Akun Anda Belum Diverifikasi
              </div>
              <p>Untuk membuat pengajuan, silakan lengkapi profil Anda di menu <Link to="/dashboard/profil" className="underline font-semibold text-yellow-900">Profil Saya</Link> dan tunggu verifikasi dari Admin.</p>
            </div>
          )}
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
