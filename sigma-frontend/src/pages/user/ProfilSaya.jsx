import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Edit3, LogOut, Camera } from 'lucide-react';
import api from '../../services/api';

const ProfilSaya = () => {
  const { user, refreshUser } = useOutletContext();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ name: '', email: '', identifier: '', kelas: '', jurusan: '', roles: [], kelas_diampu: '', mata_pelajaran: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (user) {
      setEditData({
        name: user.name || '',
        email: user.email || '',
        identifier: user.identifier || '',
        kelas: user.kelas || '',
        jurusan: user.jurusan || '',
        roles: user.teacher_roles?.map(r => r.role_type) || [],
        kelas_diampu: user.teacher_roles?.find(r => r.role_type === 'wali_kelas')?.kelas_diampu || '',
        mata_pelajaran: user.teacher_roles?.find(r => r.role_type === 'guru_mapel')?.mata_pelajaran || ''
      });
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

  const getUserStatusLabel = (status) => {
    const map = { pending: 'Menunggu Verifikasi', verified: 'Terverifikasi', rejected: 'Ditolak/Revisi' };
    return map[status] || 'Belum Lengkap';
  }

  const getUserStatusClass = (status) => {
    const map = { pending: 'badge-proses', verified: 'badge-selesai', rejected: 'badge-ditolak' };
    return map[status] || 'badge-ditolak';
  }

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
    } catch (error) { }
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    window.location.href = '/login';
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    setSaveError(null);
    try {
      await api.put('/user/profile', editData);
      await refreshUser();
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      if (error.response?.data?.errors) {
        setSaveError(Object.values(error.response.data.errors).flat().join(', '));
      } else {
        setSaveError(error.response?.data?.message || 'Gagal menyimpan profil.');
      }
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
        <h2>{user?.name || 'User'}
          {['student', 'teacher'].includes(user?.role) && (
            <span className={`badge ${getUserStatusClass(user?.status)}`} style={{ marginLeft: '10px', fontSize: '0.6em', verticalAlign: 'middle' }}>
              {getUserStatusLabel(user?.status)}
            </span>
          )}
        </h2>
        <span className="role-label">{getRoleLabel()}</span>
      </div>

      {/* Info Cards */}
      <div className="profil-info-grid">
        <div className="profil-info-card">
          <div className="info-label">Username</div>
          <div className="info-value">{user?.identifier || '-'}</div>
        </div>
        <div className="profil-info-card">
          <div className="info-label">Email</div>
          <div className="info-value">{user?.email || '-'}</div>
        </div>

        {user?.role === 'student' && (
          <>
            <div className="profil-info-card">
              <div className="info-label">Kelas</div>
              <div className="info-value">{user?.kelas || '-'}</div>
            </div>
            <div className="profil-info-card">
              <div className="info-label">Jurusan</div>
              <div className="info-value">{user?.jurusan || '-'}</div>
            </div>
          </>
        )}

        {user?.role === 'teacher' && user?.teacher_roles?.length > 0 && (
          <>
            {user.teacher_roles.find(r => r.role_type === 'wali_kelas') && (
              <div className="profil-info-card">
                <div className="info-label">Wali Kelas</div>
                <div className="info-value">{user.teacher_roles.find(r => r.role_type === 'wali_kelas').kelas_diampu}</div>
              </div>
            )}
            {user.teacher_roles.find(r => r.role_type === 'guru_mapel') && (
              <div className="profil-info-card">
                <div className="info-label">Guru Mapel</div>
                <div className="info-value">{user.teacher_roles.find(r => r.role_type === 'guru_mapel').mata_pelajaran}</div>
              </div>
            )}
          </>
        )}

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
            <h3>Update Profil {user?.status === 'verified' && <span className="text-xs text-green-600 font-bold ml-2">(Terverifikasi)</span>}</h3>

            {user?.status === 'rejected' && (
              <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm font-semibold">
                Mohon perbaiki profil Anda untuk memverifikasi akun ini.
              </div>
            )}

            {saveError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm relative mb-4">
                {saveError}
              </div>
            )}

            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                className="form-input"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                disabled={user?.status === 'verified'}
              />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-input"
                value={editData.identifier}
                onChange={(e) => setEditData({ ...editData, identifier: e.target.value })}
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

            {user?.role === 'student' && (
              <>
                <div className="form-group">
                  <label>Kelas</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Contoh: 10, 11, 12"
                    value={editData.kelas}
                    onChange={(e) => setEditData({ ...editData, kelas: e.target.value })}
                    disabled={user?.status === 'verified'}
                  />
                </div>
                <div className="form-group">
                  <label>Jurusan</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Contoh: RPL, TKJ, AKL"
                    value={editData.jurusan}
                    onChange={(e) => setEditData({ ...editData, jurusan: e.target.value })}
                    disabled={user?.status === 'verified'}
                  />
                </div>
              </>
            )}

            {user?.role === 'teacher' && (
              <div className="space-y-4">
                <div className="form-group">
                  <label className="mb-2 font-bold block text-sm">Pilih Peran Guru (Bisa pilih lebih dari satu)</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editData.roles.includes('wali_kelas')}
                        onChange={(e) => {
                          if (e.target.checked) setEditData({ ...editData, roles: [...editData.roles, 'wali_kelas'] });
                          else setEditData({ ...editData, roles: editData.roles.filter(r => r !== 'wali_kelas') });
                        }}
                        disabled={user?.status === 'verified'}
                      />
                      Wali Kelas
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editData.roles.includes('guru_mapel')}
                        onChange={(e) => {
                          if (e.target.checked) setEditData({ ...editData, roles: [...editData.roles, 'guru_mapel'] });
                          else setEditData({ ...editData, roles: editData.roles.filter(r => r !== 'guru_mapel') });
                        }}
                        disabled={user?.status === 'verified'}
                      />
                      Guru Mapel
                    </label>
                  </div>
                </div>

                {editData.roles.includes('wali_kelas') && (
                  <div className="form-group">
                    <label>Sebagai Wali Kelas dari Kelas Apa?</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Contoh: 12 RPL 1"
                      value={editData.kelas_diampu}
                      onChange={(e) => setEditData({ ...editData, kelas_diampu: e.target.value })}
                      disabled={user?.status === 'verified'}
                    />
                  </div>
                )}

                {editData.roles.includes('guru_mapel') && (
                  <div className="form-group">
                    <label>Mengajar Mata Pelajaran Apa?</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Contoh: Matematika, Bahasa Inggris"
                      value={editData.mata_pelajaran}
                      onChange={(e) => setEditData({ ...editData, mata_pelajaran: e.target.value })}
                      disabled={user?.status === 'verified'}
                    />
                  </div>
                )}
              </div>
            )}

            <div className="modal-actions" style={{ marginTop: '20px' }}>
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
