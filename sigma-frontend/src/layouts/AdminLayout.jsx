import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, BarChart3, History, Settings, Search, Bell, User as UserIcon, LogOut } from 'lucide-react';
import api from '../services/api';
import '../pages/AdminDashboard.css';

const ROLE_LABELS = {
  admin: 'Administrator',
  tatib: 'Tata Tertib',
  bk: 'Bimbingan Konseling',
  sarpras: 'Sarana Prasarana',
  osis: 'OSIS',
};

const AdminLayout = () => {
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get('/user');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/pengajuan')) return 'Pengajuan Masuk';
    if (path.includes('/statistik')) return 'Statistik';
    if (path.includes('/riwayat')) return 'Riwayat Laporan';
    if (path.includes('/pengaturan')) return 'Pengaturan';
    if (path.includes('/reports/')) return 'Detail Laporan';
    return 'Dashboard';
  };

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {}
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    navigate('/login');
  };

  const roleLabel = ROLE_LABELS[user?.role] || user?.role || 'Admin';
  const userName = user?.name || 'Admin';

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
          <NavLink to="/admin" end className={({isActive}) => isActive ? "admin-nav-item active" : "admin-nav-item"}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/admin/pengajuan" className={({isActive}) => isActive ? "admin-nav-item active" : "admin-nav-item"}>
            <FileText size={20} />
            <span>Pengajuan Masuk</span>
          </NavLink>
          <NavLink to="/admin/statistik" className={({isActive}) => isActive ? "admin-nav-item active" : "admin-nav-item"}>
            <BarChart3 size={20} />
            <span>Statistik</span>
          </NavLink>
          <NavLink to="/admin/riwayat" className={({isActive}) => isActive ? "admin-nav-item active" : "admin-nav-item"}>
            <History size={20} />
            <span>Riwayat Laporan</span>
          </NavLink>
          <NavLink to="/admin/pengaturan" className={({isActive}) => isActive ? "admin-nav-item active" : "admin-nav-item"}>
            <Settings size={20} />
            <span>Pengaturan</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">
              <UserIcon size={20} />
            </div>
            <div>
              <div style={{fontSize:'14px', fontWeight:600}}>{userName}</div>
              <div style={{fontSize:'12px', color:'var(--admin-text-muted)'}}>{roleLabel}</div>
            </div>
          </div>
          <div className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-content">
        <header className="admin-header">
          <h1>{getPageTitle()}</h1>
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

        {/* Dynamic content outlet based on current route */}
        <Outlet context={{ searchTerm }} />

      </main>
    </div>
  );
};

export default AdminLayout;
