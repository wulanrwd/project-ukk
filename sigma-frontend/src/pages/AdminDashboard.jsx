import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  History, 
  Settings, 
  Search, 
  Bell, 
  MoreVertical,
  LogOut,
  User as UserIcon,
  Eye,
  Edit2,
  AlertCircle,
  Clock,
  CheckCircle2,
  Users
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import api from '../services/api';
import './AdminDashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    progress: 0,
    resolved: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await api.get('/reports');
      const data = response.data;
      setReports(data);
      
      // Calculate basic stats
      const total = data.length;
      const newCount = data.filter(r => r.status === 'pending').length;
      const progressCount = data.filter(r => r.status === 'processing').length;
      const resolvedCount = data.filter(r => r.status === 'resolved' || r.status === 'completed').length;
      
      setStats({
        total,
        new: newCount,
        progress: progressCount,
        resolved: resolvedCount
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {}
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    navigate('/login');
  };

  // Mock Chart Data for visualization
  const barData = {
    labels: ['Fasilitas', 'Bullying', 'Ketertiban', 'Lainnya'],
    datasets: [
      {
        label: 'Jumlah Laporan',
        data: [32, 12, 5, 10],
        backgroundColor: 'rgba(255, 107, 107, 0.7)',
        borderColor: '#ff6b6b',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const pieData = {
    labels: ['Fasilitas', 'Bullying', 'Ketertiban', 'Lainnya'],
    datasets: [
      {
        data: [38, 28, 24, 10],
        backgroundColor: [
          '#a5b4fc', // Indigo 300
          '#fca5a5', // Red 300
          '#fcd34d', // Amber 300
          '#99f6e4', // Teal 200
        ],
        borderWidth: 0,
      },
    ],
  };

  const filteredReports = reports.filter(r => 
    r.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id?.toString().includes(searchTerm)
  );

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <div className="logo-icon">
            <Bell size={20} />
          </div>
          <span className="logo-text">SIGMA</span>
        </div>

        <nav className="admin-sidebar-nav">
          <NavLink to="/admin" className="admin-nav-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <div className="admin-nav-item">
            <FileText size={20} />
            <span>Pengajuan Masuk</span>
          </div>
          <div className="admin-nav-item">
            <BarChart3 size={20} />
            <span>Statistik</span>
          </div>
          <div className="admin-nav-item">
            <History size={20} />
            <span>Riwayat Laporan</span>
          </div>
          <div className="admin-nav-item">
            <Settings size={20} />
            <span>Pengaturan</span>
          </div>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">
              <UserIcon size={20} />
            </div>
            <div>
              <div style={{fontSize:'14px', fontWeight:600}}>Admin</div>
              <div style={{fontSize:'12px', color:'var(--admin-text-muted)'}}>Hai admin :D</div>
            </div>
          </div>
          <div className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <header className="admin-header">
          <h1>Dashboard</h1>
          <div className="admin-header-actions">
            <div className="admin-search-bar">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari Laporan..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="admin-notif-btn">
              <Bell size={20} />
              <div className="admin-notif-badge">3</div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon" style={{backgroundColor:'#eff6ff', color:'#3b82f6'}}>
              <FileText size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.new || 12}</h3>
              <p>Laporan Baru</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-icon" style={{backgroundColor:'#fffbeb', color:'#d97706'}}>
              <Clock size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.progress || 10}</h3>
              <p>Dalam Proses</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-icon" style={{backgroundColor:'#ecfdf5', color:'#059669'}}>
              <CheckCircle2 size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.resolved || 14}</h3>
              <p>Laporan Selesai</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-icon" style={{backgroundColor:'#fef2f2', color:'#ef4444'}}>
              <Users size={24} />
            </div>
            <div className="stat-info">
              <h3>40</h3>
              <p>Pengguna Aktif</p>
            </div>
          </div>
        </section>

        {/* Charts Grid */}
        <section className="admin-charts-grid">
          <div className="admin-chart-card">
            <h2>
              Aktivitas Laporan 30 Hari Terakhir
              <select className="text-xs border rounded p-1 font-normal outline-none">
                <option>30 Hari</option>
              </select>
            </h2>
            <div style={{height: '250px'}}>
              <Bar 
                data={barData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { beginAtZero: true, grid: { color: '#f3f4f6' } },
                    x: { grid: { display: false } }
                  }
                }} 
              />
            </div>
          </div>

          <div className="admin-chart-card">
            <h2>Distribusi Jenis Laporan</h2>
            <div style={{height: '200px', display:'flex', justifyContent:'center'}}>
              <Pie 
                data={pieData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, usePointStyle: true } } }
                }} 
              />
            </div>
          </div>
        </section>

        {/* Reports Table Area */}
        <section className="admin-table-card">
          <h2>Laporan Terbaru</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID Laporan</th>
                <th>Jenis</th>
                <th>Tanggal</th>
                <th>Status</th>
                <th>Prioritas</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.length > 0 ? (
                filteredReports.slice(0, 5).map((report, idx) => (
                  <tr key={report.id || idx}>
                    <td className="font-medium text-gray-500">#{report.id || `00${idx+1}`}</td>
                    <td>{report.category?.name || 'Fasilitas'}</td>
                    <td>{new Date(report.created_at).toLocaleDateString('id-ID', {day:'2-digit', month:'short', year:'numeric'}) || '12 Mei 2026'}</td>
                    <td>
                      <span className={`status-badge status-${(report.status || 'pending').toLowerCase() === 'pending' ? 'new' : (report.status === 'processing' ? 'progress' : 'resolved')}`}>
                        {report.status === 'pending' ? 'Baru' : (report.status === 'processing' ? 'Proses' : 'Selesai')}
                      </span>
                    </td>
                    <td>
                      <span className={`priority-badge priority-${(idx % 3 === 0) ? 'high' : (idx % 3 === 1 ? 'mid' : 'low')}`}>
                        {idx % 3 === 0 ? 'Tinggi' : (idx % 3 === 1 ? 'Penting' : 'Sedang')}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <Eye size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                        <Edit2 size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500 italic">Belum ada laporan masuk.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
