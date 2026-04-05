import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  Users,
  Eye,
  Edit2,
  Calendar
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
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import api from '../../services/api';
import { useOutletContext, Link } from 'react-router-dom';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const CHART_COLORS = [
  '#a5b4fc', 
  '#fca5a5', 
  '#fcd34d', 
  '#99f6e4',
  '#c4b5fd',
  '#fda4af',
];

const STATUS_MAP = {
  pending: { label: 'Baru', badgeClass: 'status-new' },
  in_progress: { label: 'Proses', badgeClass: 'status-progress' },
  resolved: { label: 'Selesai', badgeClass: 'status-resolved' },
  rejected: { label: 'Ditolak', badgeClass: 'status-new' },
};

const AdminIndex = () => {
  const { searchTerm } = useOutletContext();
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [period, setPeriod] = useState('all');

  const PERIOD_OPTIONS = [
    { value: 'all', label: 'Semua' },
    { value: '1d', label: 'Hari Ini' },
    { value: '7d', label: '7 Hari' },
    { value: '30d', label: '30 Hari' },
    { value: '180d', label: '6 Bulan' },
  ];

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 30000);
    return () => clearInterval(interval);
  }, [period]);

  const fetchDashboard = async () => {
    try {
      const response = await api.get(`/admin/dashboard?period=${period}`);
      setDashboardData(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching dashboard:', err);
      setError('Gagal memuat data dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-500" style={{
          width: 40, height: 40, border: '3px solid #f0e0dd', borderTopColor: '#e03131',
          borderRadius: '50%', animation: 'spin 0.7s linear infinite'
        }}></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500">
        <p>{error}</p>
        <button onClick={fetchDashboard} className="mt-4 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
          Coba Lagi
        </button>
      </div>
    );
  }

  const { stats, category_labels, category_counts, recent_reports } = dashboardData;

  const barData = {
    labels: category_labels,
    datasets: [
      {
        label: 'Jumlah Laporan',
        data: category_counts,
        backgroundColor: 'rgba(255, 107, 107, 0.7)',
        borderColor: '#ff6b6b',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const pieData = {
    labels: category_labels,
    datasets: [
      {
        data: category_counts,
        backgroundColor: CHART_COLORS.slice(0, category_labels.length),
        borderWidth: 0,
      },
    ],
  };

  const filteredReports = (recent_reports || []).filter(r => 
    r.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id?.toString().includes(searchTerm)
  );

  return (
    <>
      {/* Period Filter */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16, gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', borderRadius: 12, padding: '4px 6px', border: '1px solid #e5e7eb' }}>
          <Calendar size={14} color="#6b7280" style={{ marginLeft: 6 }} />
          {PERIOD_OPTIONS.map(opt => (
            <button 
              key={opt.value}
              onClick={() => setPeriod(opt.value)}
              style={{
                padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
                fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                background: period === opt.value ? '#e03131' : 'transparent',
                color: period === opt.value ? 'white' : '#6b7280',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon" style={{backgroundColor:'#eff6ff', color:'#3b82f6'}}>
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.new}</h3>
            <p>Laporan Baru</p>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon" style={{backgroundColor:'#fffbeb', color:'#d97706'}}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.in_progress}</h3>
            <p>Dalam Proses</p>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon" style={{backgroundColor:'#ecfdf5', color:'#059669'}}>
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.resolved}</h3>
            <p>Laporan Selesai</p>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon" style={{backgroundColor:'#fef2f2', color:'#ef4444'}}>
            <Users size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.active_users}</h3>
            <p>Pengguna Aktif</p>
          </div>
        </div>
      </section>

      {/* Charts Grid */}
      <section className="admin-charts-grid">
        <div className="admin-chart-card">
          <h2>
            Laporan per Kategori
            <span style={{ fontSize: 12, fontWeight: 400, color: '#999' }}>Total: {stats.total}</span>
          </h2>
          <div style={{height: '250px'}}>
            <Bar 
              data={barData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { stepSize: 1 } },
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
              <th>Judul</th>
              <th>Jenis</th>
              <th>Pelapor</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => {
                const statusInfo = STATUS_MAP[report.status] || STATUS_MAP.pending;
                return (
                  <tr key={report.id}>
                    <td className="font-medium text-gray-500">#{report.id}</td>
                    <td>{report.title || 'Tanpa Judul'}</td>
                    <td>{report.category}</td>
                    <td>{report.reporter}</td>
                    <td>{report.date}</td>
                    <td>
                      <span className={`status-badge ${statusInfo.badgeClass}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <Link to={`/admin/reports/${report.id}`}>
                          <Eye size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500 italic">Belum ada laporan masuk.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </>
  );
};

export default AdminIndex;
