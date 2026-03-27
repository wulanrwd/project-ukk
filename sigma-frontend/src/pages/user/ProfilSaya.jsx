import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Edit3, LogOut, Camera } from 'lucide-react';
import api from '../../services/api';

const ProfilSaya = () => {
  const { user, refreshUser } = useOutletContext();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ name: '', email: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (user) {
      setEditData({ name: user.name || '', email: user.email || '' });
    }
  }, [user]);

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

  const getInitial = () => {
    if (user?.name) return user.name.charAt(0).toUpperCase();
    return 'U';
  };

  const getRoleLabel = () => {
    const role = user?.role;
    if (role === 'student') return 'Siswa';
    if (role === 'teacher') return 'Guru';
    return 'Pelapor';
  };

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {}
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    window.location.href = '/login';
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      await api.put('/user/profile', editData);
      await refreshUser();
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran file maksimal 2MB');
      return;
    }
    const formData = new FormData();
    formData.append('photo', file);
    try {
      await api.post('/user/profile/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await refreshUser();
    } catch (error) {
      console.error('Error uploading photo:', error);
    }
  };

  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status === 'resolved').length;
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
      {/* Profile Header */}
      <div className="profil-header">
        <div className="profil-avatar-large" style={{ position: 'relative', cursor: 'pointer' }}>
          {user?.profile_photo ? (
            <img src={`http://localhost:8000/storage/${user.profile_photo}`} alt={user.name} />
          ) : (
            getInitial()
          )}
          <label style={{
            position: 'absolute', bottom: 0, right: 0,
            background: '#c0392b', borderRadius: '50%', width: 24, height: 24,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}>
            <Camera size={12} color="white" />
            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
          </label>
        </div>
        <h2>{user?.name || 'User'}</h2>
        <span className="role-label">{getRoleLabel()}</span>
      </div>

      {/* Info Cards */}
      <div className="profil-info-grid">
        <div className="profil-info-card">
          <div className="info-label">NIP / NISN</div>
          <div className="info-value">{user?.identifier || '-'}</div>
        </div>
        <div className="profil-info-card">
          <div className="info-label">Email</div>
          <div className="info-value">{user?.email || '-'}</div>
        </div>
        <div className="profil-info-card">
          <div className="info-label">Jumlah Laporan</div>
          <div className="info-value">{totalReports}</div>
        </div>
      </div>
      <div className="profil-info-grid" style={{ gridTemplateColumns: 'repeat(1, 1fr)', maxWidth: '33%' }}>
        <div className="profil-info-card">
          <div className="info-label">Laporan Selesai</div>
          <div className="info-value">{resolvedReports}</div>
        </div>
      </div>

      {/* Laporan Terbaru */}
      <h3 className="section-title" style={{ marginTop: '28px' }}>Laporan Terbaru</h3>
      <div className="profil-reports-list">
        {recentReports.length === 0 ? (
          <div className="empty-state">
            <p>Belum ada laporan.</p>
          </div>
        ) : (
          recentReports.map(report => (
            <div key={report.id} className="profil-report-item">
              <span>{report.title || 'Laporan #' + report.id}</span>
              <span className={`badge ${getStatusClass(report.status)}`}>
                {getStatusLabel(report.status)}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Actions */}
      <div className="profil-actions">
        <button className="btn-outline" onClick={() => setShowEditModal(true)}>
          <Edit3 size={14} /> Edit Profil
        </button>
        <button className="btn-outline" onClick={handleLogout}>
          <LogOut size={14} /> Keluar
        </button>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Edit Profil</h3>
            <div className="form-group">
              <label>Nama</label>
              <input
                type="text"
                className="form-input"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-input"
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
              />
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowEditModal(false)}>Batal</button>
              <button className="btn-save" onClick={handleSaveProfile} disabled={isSaving}>
                {isSaving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilSaya;
