import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Search } from 'lucide-react';
import api from '../../services/api';

const StatusTanggapan = () => {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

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
    const map = { pending: 'Baru', in_progress: 'Proses', resolved: 'Selesai', rejected: 'Ditolak' };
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

  const filteredReports = reports.filter(report => {
    const matchStatus = filter === 'all' || report.status === filter;
    const matchSearch = !searchTerm || 
      report.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id?.toString().includes(searchTerm);
    return matchStatus && matchSearch;
  });

  return (
    <div>
      <div className="page-header">
        <h2>Status Laporan Anda</h2>
        <p>Berikut adalah daftar laporan yang telah Anda ajukan.</p>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: 16, maxWidth: 360 }}>
        <div style={{ display:'flex', alignItems:'center', background:'white', border:'1.5px solid #e5e7eb', borderRadius:12, padding:'8px 14px', gap:8 }}>
          <Search size={16} color="#9ca3af" />
          <input 
            type="text" 
            placeholder="Cari judul laporan..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ border:'none', outline:'none', fontSize:14, flex:1, background:'transparent' }}
          />
        </div>
      </div>

      <div className="filter-pills">
        <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Semua</button>
        <button className={`filter-pill ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>Baru</button>
        <button className={`filter-pill ${filter === 'in_progress' ? 'active' : ''}`} onClick={() => setFilter('in_progress')}>Proses</button>
        <button className={`filter-pill ${filter === 'resolved' ? 'active' : ''}`} onClick={() => setFilter('resolved')}>Selesai</button>
        <button className={`filter-pill ${filter === 'rejected' ? 'active' : ''}`} onClick={() => setFilter('rejected')}>Ditolak</button>
      </div>

      {filteredReports.length === 0 ? (
        <div className="empty-state">
          <h3>Belum ada laporan {filter !== 'all' ? 'dengan status ini' : ''}</h3>
          <p>{filter !== 'all' ? 'Pilih status lain.' : 'Anda belum pernah membuat pengajuan.'}</p>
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
                <th style={{width: '25%'}}>Tanggapan Admin</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report, idx) => (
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
                    {report.comments && report.comments.length > 0 ? (
                        <div style={{fontSize: 12, color: '#4b5563', maxWidth: 200, WebkitLineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitBoxOrient: 'vertical'}}>
                           {report.comments[report.comments.length - 1].body}
                        </div>
                    ) : (
                        <span style={{fontSize: 12, color: '#9ca3af', fontStyle: 'italic'}}>- Belum ada -</span>
                    )}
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

export default StatusTanggapan;
