import React, { useState, useEffect } from 'react';
import { Bell, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AdminNotificationBell = () => {
  const [reports, setReports] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/admin/notifications');
      setReports(res.data.recent_reports);
      setUnreadCount(res.data.unread_count);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 20000); // 20s polling
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative inline-block text-left" style={{ zIndex: 50 }}>
      <button 
        onClick={() => setShowDropdown(!showDropdown)}
        style={{
          position: 'relative', padding: 8, background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        <div style={{ color: '#666' }}>
          <Bell size={20} />
        </div>
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: 2, right: 2, background: '#ef4444', color: 'white',
            fontSize: 10, width: 16, height: 16, borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <>
          <div style={{position: 'fixed', inset: 0, zIndex: 40}} onClick={() => setShowDropdown(false)}></div>
          <div style={{
            position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 340,
            background: 'white', borderRadius: 16, boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
            border: '1px solid #f3f4f6', overflow: 'hidden', zIndex: 50,
          }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6' }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1f2937' }}>Laporan Masuk Baru</h3>
            </div>

            <div style={{ maxHeight: 360, overflowY: 'auto' }}>
              {reports.length === 0 ? (
                <div style={{ padding: 30, textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
                  Tidak ada laporan baru 7 hari terakhir.
                </div>
              ) : (
                reports.map((r) => (
                  <div key={r.id} style={{
                    padding: 16, borderBottom: '1px solid #f9fafb',
                    background: r.status === 'pending' ? '#eff6ff' : 'white',
                    display: 'flex', gap: 12
                  }}>
                    <div style={{
                      height: 36, width: 36, borderRadius: '50%', flexShrink: 0,
                      background: r.status === 'pending' ? '#eab308' : '#cbd5e1',
                      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }}>
                      <AlertCircle size={18} />
                    </div>
                    <div style={{flex: 1}}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: r.status === 'pending' ? 700 : 500, color: '#1f2937' }}>
                        #{r.id} - {r.title}
                      </p>
                      <p style={{ margin: '4px 0 0', fontSize: 11, color: '#6b7280' }}>
                        Dari: {r.reporter} | Kat: {r.category}
                      </p>
                      <p style={{ margin: '6px 0 0', fontSize: 10, color: '#9ca3af', fontStyle: 'italic' }}>
                        {new Date(r.created_at).toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Link to="/admin/pengajuan" onClick={() => setShowDropdown(false)} style={{
              display: 'block', padding: 14, textAlign: 'center', fontSize: 11, fontWeight: 700,
              color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1, 
              background: '#f9fafb', textDecoration: 'none', borderTop: '1px solid #f3f4f6'
            }}>
              Lihat Pengajuan Masuk
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminNotificationBell;
