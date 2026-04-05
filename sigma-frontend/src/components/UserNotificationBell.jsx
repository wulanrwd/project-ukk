import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const UserNotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      const newUnreadCount = res.data.unread_count;
      
      // Toast check
      if (
        newUnreadCount > unreadCount && 
        res.data.notifications.length > 0 &&
        !res.data.notifications[0].is_read
      ) {
        setToast(res.data.notifications[0]);
        setTimeout(() => setToast(null), 5000);
      }

      setNotifications(res.data.notifications);
      setUnreadCount(newUnreadCount);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000);
    return () => clearInterval(interval);
  }, [unreadCount]);

  const handleMarkAllRead = async () => {
    try {
      await api.post('/notifications/read-all');
      setUnreadCount(0);
      setNotifications(notifications.map(n => ({...n, is_read: true})));
    } catch (e) {}
  };

  const handleMarkRead = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`);
      setUnreadCount(Math.max(0, unreadCount - 1));
      setNotifications(notifications.map(n => n.id === id ? {...n, is_read: true} : n));
    } catch (e) {}
  };

  return (
    <div className="relative inline-block text-left" style={{ zIndex: 50 }}>
      {toast && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20, 
          background: 'white', borderLeft: '4px solid #10b981',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: 16,
          borderRadius: 8, display: 'flex', gap: 12, alignItems: 'center', zIndex: 100,
        }}>
          <div style={{ background: '#d1fae5', padding: 8, borderRadius: '50%', color: '#059669' }}>
            <Bell size={20} />
          </div>
          <div style={{ paddingRight: 24 }}>
            <h4 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#1f2937' }}>{toast.title}</h4>
            <p style={{ margin: 0, fontSize: 11, color: '#6b7280' }}>{toast.message}</p>
          </div>
          <button onClick={() => setToast(null)} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', position: 'absolute', right: 10, top: 10 }}>✕</button>
        </div>
      )}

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
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1f2937' }}>Notifikasi Terbaru</h3>
              {unreadCount > 0 && (
                <button onClick={handleMarkAllRead} style={{ background: 'none', border: 'none', fontSize: 12, color: '#3b82f6', cursor: 'pointer', fontWeight: 600 }}>
                  Tandai baca
                </button>
              )}
            </div>

            <div style={{ maxHeight: 360, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div style={{ padding: 30, textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
                  Belum ada notifikasi
                </div>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} onClick={() => !n.is_read && handleMarkRead(n.id)} style={{
                    padding: 16, borderBottom: '1px solid #f9fafb', cursor: 'pointer',
                    background: n.is_read ? 'white' : '#eff6ff', transition: 'background 0.2s',
                    display: 'flex', gap: 12
                  }}>
                    <div style={{
                      height: 36, width: 36, borderRadius: '50%', flexShrink: 0,
                      background: n.type === 'new_comment' ? '#8b5cf6' : '#3b82f6',
                      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }}>
                      {n.type === 'new_comment' ? '💬' : '⚙️'}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: n.is_read ? 600 : 700, color: '#1f2937' }}>
                        {n.title}
                      </p>
                      <p style={{ margin: '4px 0 0', fontSize: 11, color: '#6b7280' }}>
                        {n.message}
                      </p>
                      <p style={{ margin: '6px 0 0', fontSize: 10, color: '#9ca3af', fontStyle: 'italic' }}>
                        {new Date(n.created_at).toLocaleString('id-ID')}
                      </p>
                      
                      <Link to={`/dashboard/reports/${n.report_id}`} 
                        onClick={() => setShowDropdown(false)}
                        style={{
                          display: 'inline-block', marginTop: 8, fontSize: 10, fontWeight: 700,
                          color: n.type === 'new_comment' ? '#7c3aed' : '#2563eb',
                          border: `1px solid ${n.type === 'new_comment' ? '#8b5cf6' : '#3b82f6'}`,
                          padding: '4px 12px', borderRadius: 20, textDecoration: 'none', textTransform: 'uppercase'
                      }}>
                        Lihat Detail
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Link to="/dashboard/status-tanggapan" onClick={() => setShowDropdown(false)} style={{
              display: 'block', padding: 14, textAlign: 'center', fontSize: 11, fontWeight: 700,
              color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1, 
              background: '#f9fafb', textDecoration: 'none', borderTop: '1px solid #f3f4f6'
            }}>
              Lihat Semua Status
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default UserNotificationBell;
