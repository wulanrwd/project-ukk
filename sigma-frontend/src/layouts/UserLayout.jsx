import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Home, PlusCircle, ClipboardList, MessageSquare, User as UserIcon, LogOut, Bell } from 'lucide-react';
import api from '../services/api';
import UserNotificationBell from '../components/UserNotificationBell';
import './UserLayout.css';

const UserLayout = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get('/user');
      setUser(response.data);
      // Store user data in localStorage for easy access
      localStorage.setItem('user_name', response.data.name);
      localStorage.setItem('user_id', response.data.id);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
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

  return (
    <div className="user-dashboard">
      {/* Sidebar */}
      <aside className="user-sidebar">
        <div className="user-sidebar-logo">
          <div className="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>
          </div>
          <span className="logo-text">SIGMA</span>
        </div>

        <nav className="user-sidebar-nav">
          <NavLink to="/dashboard" end className={({isActive}) => isActive ? "user-nav-item active" : "user-nav-item"}>
            <Home size={18} />
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/dashboard/buat-pengajuan" className={({isActive}) => isActive ? "user-nav-item active" : "user-nav-item"}>
            <PlusCircle size={18} />
            <span>Buat Pengajuan</span>
          </NavLink>
          <NavLink to="/dashboard/status-tanggapan" className={({isActive}) => isActive ? "user-nav-item active" : "user-nav-item"}>
            <MessageSquare size={18} />
            <span>Status & Tanggapan</span>
          </NavLink>
          <NavLink to="/dashboard/profil" className={({isActive}) => isActive ? "user-nav-item active" : "user-nav-item"}>
            <UserIcon size={18} />
            <span>Profil Saya</span>
          </NavLink>
        </nav>

        <div className="user-sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.profile_photo ? (
                <img src={`http://localhost:8000/storage/${user.profile_photo}`} alt={user.name} />
              ) : (
                getInitial()
              )}
            </div>
            <div className="user-info-text">
              <span className="user-info-name">{user?.name || 'Loading...'}</span>
              <span className="user-info-role">{getRoleLabel()}</span>
            </div>
          </div>
          <div className="user-logout-btn" onClick={handleLogout} title="Keluar">
            <LogOut size={18} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="user-content">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
          <UserNotificationBell />
        </div>
        <Outlet context={{ user, refreshUser: fetchUser }} />
      </main>
    </div>
  );
};

export default UserLayout;
