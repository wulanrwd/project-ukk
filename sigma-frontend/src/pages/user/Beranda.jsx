import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import api from '../../services/api';

const Beranda = () => {
  const { user } = useOutletContext();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ baru: 0, proses: 0 });
  const [points, setPoints] = useState(null);
  const [flagDismissed, setFlagDismissed] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  // Fetch points when user is loaded and verified
  useEffect(() => {
    if (user?.status === 'verified') {
      fetchPoints();
    }
  }, [user]);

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

  const fetchPoints = async () => {
    try {
      const response = await api.get('/points');
      setPoints(response.data.total_points);
    } catch (error) {
      // Silently fail — points card just won't show
      console.error('Error fetching points:', error);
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

        {/* Points Card + Status Card container */}
        <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
          {/* Points Card — only for verified users */}
          {user?.status === 'verified' ? (
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              borderRadius: 20,
              padding: '24px 28px',
              color: 'white',
              minWidth: 200,
              boxShadow: '0 8px 30px rgba(217, 119, 6, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 12px 0', opacity: 0.95 }}>
                Poin Saya
              </h3>
              <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 36, fontWeight: 800, display: 'block' }}>
                  💎 {points !== null ? points : '...'}
                </span>
                <span style={{ fontSize: 12, opacity: 0.85 }}>poin</span>
              </div>
              <Link to="/dashboard/poin" style={{
                display: 'block',
                textAlign: 'center',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: 8,
                padding: 8,
                color: 'white',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 500,
                transition: 'background 0.2s',
              }}>
                Lihat & Tukar Poin
              </Link>
            </div>
          ) : (
            /* Muted message for unverified users */
            user && (
              <div style={{
                background: '#f9fafb',
                borderRadius: 20,
                padding: '24px 28px',
                minWidth: 200,
                border: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <p style={{ fontSize: 13, color: '#9ca3af', textAlign: 'center', margin: 0 }}>
                  🔒 Verifikasi akun untuk mengaktifkan poin
                </p>
              </div>
            )
          )}

          {/* Existing Status Card */}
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
      </div>

      {/* Flagged user warning banner */}
      {user?.is_flagged && !flagDismissed && (
        <div style={{
          background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
          border: '1px solid #fbbf24',
          borderRadius: 12,
          padding: '16px 20px',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
        }}>
          <span style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>⚠️</span>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#92400e', fontWeight: 600, marginBottom: 4 }}>
              Akun Dalam Tinjauan
            </p>
            <p style={{ margin: 0, fontSize: 13, color: '#a16207', lineHeight: 1.5 }}>
              Akun kamu sedang dalam tinjauan admin karena poin kamu telah mencapai batas minimum. 
              Kamu masih bisa membuat laporan, namun harap perhatikan kualitas laporan yang kamu kirimkan.
            </p>
          </div>
          <button
            onClick={() => setFlagDismissed(true)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#a16207', fontSize: 18, padding: 4, flexShrink: 0,
              lineHeight: 1,
            }}
            title="Tutup"
          >
            ✕
          </button>
        </div>
      )}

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
