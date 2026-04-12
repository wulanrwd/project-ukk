import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import QRCode from 'qrcode';
import api from '../../services/api';

const PoinSaya = () => {
  const { user } = useOutletContext();
  const [totalPoints, setTotalPoints] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [menus, setMenus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // History modal
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  // Confirm modal
  const [confirmMenu, setConfirmMenu] = useState(null);
  const [isRedeeming, setIsRedeeming] = useState(false);

  // QR modal
  const [qrData, setQrData] = useState(null);
  const [qrImageUrl, setQrImageUrl] = useState('');
  const [countdown, setCountdown] = useState(0);
  const countdownRef = useRef(null);

  const [activeRedemption, setActiveRedemption] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [pointsRes, menusRes] = await Promise.all([
        api.get('/points'),
        api.get('/kopsis-menus'),
      ]);
      setTotalPoints(pointsRes.data.total_points);
      setTransactions(pointsRes.data.recent_transactions || []);
      setMenus(menusRes.data);
      
      if (pointsRes.data.active_redemption) {
        setActiveRedemption(pointsRes.data.active_redemption);
      } else {
        setActiveRedemption(null);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHistory = async () => {
    setHistoryLoading(true);
    setShowHistory(true);
    try {
      const res = await api.get('/points/history');
      setHistoryData(res.data.data || res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleRedeem = async () => {
    if (!confirmMenu) return;
    setIsRedeeming(true);
    try {
      const res = await api.post('/redeem', { kopsis_menu_id: confirmMenu.id });
      setConfirmMenu(null);

      // Generate QR code image
      const qrToken = res.data.qr_token;
      const expiresAt = new Date(res.data.expires_at);
      const qrUrl = await QRCode.toDataURL(qrToken, {
        width: 280,
        margin: 2,
        color: { dark: '#1f2937', light: '#ffffff' },
      });

      setQrImageUrl(qrUrl);
      setQrData({ token: qrToken, expiresAt, menuName: confirmMenu.name });

      // Start countdown
      startCountdown(expiresAt);

      // Refresh points
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal menukarkan poin');
    } finally {
      setIsRedeeming(false);
    }
  };

  const startCountdown = useCallback((expiresAt) => {
    if (countdownRef.current) clearInterval(countdownRef.current);

    const update = () => {
      const now = new Date();
      const diff = Math.max(0, Math.floor((expiresAt - now) / 1000));
      setCountdown(diff);
      if (diff <= 0) {
        clearInterval(countdownRef.current);
      }
    };

    update();
    countdownRef.current = setInterval(update, 1000);
  }, []);

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  const handleOpenActiveQR = async () => {
    if (!activeRedemption) return;
    try {
      const qrToken = activeRedemption.qr_token;
      const expiresAt = new Date(activeRedemption.expires_at);
      const qrUrl = await QRCode.toDataURL(qrToken, {
        width: 280,
        margin: 2,
        color: { dark: '#1f2937', light: '#ffffff' },
      });

      setQrImageUrl(qrUrl);
      setQrData({ token: qrToken, expiresAt, menuName: activeRedemption.kopsis_menu.name });
      startCountdown(expiresAt);
    } catch (err) {
      console.error(err);
    }
  };

  const formatCountdown = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="user-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Top: Point Balance */}
      <div style={{
        background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 50%, #a93226 100%)',
        borderRadius: 20, padding: '32px 36px', color: 'white',
        marginBottom: 32, boxShadow: '0 8px 30px rgba(192, 57, 43, 0.3)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div>
          <p style={{ fontSize: 14, opacity: 0.9, margin: '0 0 4px 0', fontWeight: 500 }}>Total Poin Kamu</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 48, fontWeight: 800 }}>💎 {totalPoints}</span>
            <span style={{ fontSize: 16, opacity: 0.8 }}>poin</span>
          </div>
        </div>
        <button onClick={fetchHistory} style={{
          background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
          color: 'white', padding: '10px 20px', borderRadius: 10,
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
          transition: 'all 0.2s', backdropFilter: 'blur(4px)',
        }}>
          📋 Riwayat Poin
        </button>
      </div>

      {/* Active Redemption Banner (Shows if there is a pending QR) */}
      {activeRedemption && !qrData && (
        <div style={{
          background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
          border: '1px solid #f59e0b',
          borderRadius: 16,
          padding: '16px 20px',
          marginBottom: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 28 }}>⏰</span>
            <div>
              <p style={{ margin: 0, fontSize: 13, color: '#92400e', fontWeight: 700 }}>Kamu memiliki QR Penukaran yang aktif!</p>
              <p style={{ margin: 0, fontSize: 12, color: '#b45309' }}>Segera ke petugas kopsis untuk mengambil "{activeRedemption.kopsis_menu.name}".</p>
            </div>
          </div>
          <button onClick={handleOpenActiveQR} style={{
            background: '#d97706',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(217, 119, 6, 0.3)',
          }}>
            Tampilkan QR
          </button>
        </div>
      )}

      {/* Redemption Catalog */}
      <h3 style={{
        fontSize: 20, fontWeight: 700, color: '#c0392b',
        margin: '0 0 20px 0', fontFamily: "'Poppins', sans-serif",
      }}>
        Menu Kopsis
      </h3>

      {menus.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '48px 20px',
          background: 'white', borderRadius: 16,
          border: '1px solid #f0e0dd',
        }}>
          <p style={{ fontSize: 40, marginBottom: 8 }}>🍽️</p>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#666' }}>Belum ada menu tersedia</p>
          <p style={{ fontSize: 13, color: '#999' }}>Menu kopsis akan ditambahkan oleh admin.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 16,
        }}>
          {menus.map(menu => {
            const canRedeem = totalPoints >= menu.points_required;
            const outOfStock = menu.stock === 0;
            return (
              <div key={menu.id} style={{
                background: 'white', borderRadius: 16, overflow: 'hidden',
                border: '1px solid #f0e0dd', transition: 'all 0.2s',
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              }}>
                {/* Menu image or placeholder */}
                <div style={{
                  height: 140, background: menu.image_path
                    ? `url(http://localhost:8000/storage/${menu.image_path}) center/cover`
                    : 'linear-gradient(135deg, #fce8e6, #f8b4b4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {!menu.image_path && (
                    <span style={{ fontSize: 48 }}>🍕</span>
                  )}
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <h4 style={{ fontSize: 15, fontWeight: 600, color: '#333', margin: '0 0 4px 0' }}>
                    {menu.name}
                  </h4>
                  {menu.description && (
                    <p style={{ fontSize: 12, color: '#999', margin: '0 0 12px 0', lineHeight: 1.4 }}>
                      {menu.description}
                    </p>
                  )}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{
                      fontSize: 16, fontWeight: 700, color: '#d97706',
                    }}>
                      💎 {menu.points_required} pts
                    </span>
                    {menu.stock !== -1 && (
                      <span style={{ fontSize: 11, color: outOfStock ? '#dc2626' : '#999' }}>
                        {outOfStock ? 'Habis' : `Stok: ${menu.stock}`}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => canRedeem && !outOfStock && setConfirmMenu(menu)}
                    disabled={!canRedeem || outOfStock}
                    title={!canRedeem ? 'Poin kamu tidak cukup' : outOfStock ? 'Stok habis' : ''}
                    style={{
                      width: '100%', marginTop: 12, padding: '10px 16px',
                      borderRadius: 10, border: 'none', fontSize: 13, fontWeight: 600,
                      cursor: (!canRedeem || outOfStock) ? 'not-allowed' : 'pointer',
                      background: (!canRedeem || outOfStock)
                        ? '#e5e7eb'
                        : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                      color: (!canRedeem || outOfStock) ? '#9ca3af' : 'white',
                      transition: 'all 0.2s',
                    }}
                  >
                    {outOfStock ? 'Stok Habis' : !canRedeem ? 'Poin Tidak Cukup' : '🎁 Tukar'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* === HISTORY MODAL === */}
      {showHistory && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000,
        }} onClick={() => setShowHistory(false)}>
          <div style={{
            background: 'white', borderRadius: 16, padding: 28, width: 520,
            maxWidth: '90vw', maxHeight: '80vh', overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>📋 Riwayat Poin</h3>
              <button onClick={() => setShowHistory(false)} style={{
                background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: 20, padding: 4,
              }}>✕</button>
            </div>

            {historyLoading ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div className="spinner"></div>
              </div>
            ) : historyData.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>
                Belum ada riwayat poin.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {historyData.map((tx) => (
                  <div key={tx.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '12px 16px', borderRadius: 10,
                    background: tx.change > 0 ? '#ecfdf5' : tx.change < 0 ? '#fef2f2' : '#f9fafb',
                    border: `1px solid ${tx.change > 0 ? '#d1fae5' : tx.change < 0 ? '#fee2e2' : '#e5e7eb'}`,
                  }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#333' }}>{tx.reason}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 11, color: '#999' }}>{formatDate(tx.created_at)}</p>
                    </div>
                    <span style={{
                      fontSize: 16, fontWeight: 700, flexShrink: 0,
                      color: tx.change > 0 ? '#059669' : tx.change < 0 ? '#dc2626' : '#666',
                    }}>
                      {tx.change > 0 ? '+' : ''}{tx.change}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* === CONFIRM MODAL === */}
      {confirmMenu && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000,
        }} onClick={() => !isRedeeming && setConfirmMenu(null)}>
          <div style={{
            background: 'white', borderRadius: 16, padding: 28, width: 400,
            maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            textAlign: 'center',
          }} onClick={e => e.stopPropagation()}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%', background: '#fef3c7',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 24,
            }}>🎁</div>
            <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>
              Konfirmasi Penukaran
            </h3>
            <p style={{ color: '#666', fontSize: 14, margin: '0 0 24px' }}>
              Tukar <strong>{confirmMenu.name}</strong> dengan <strong>{confirmMenu.points_required} poin</strong>?
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button onClick={() => setConfirmMenu(null)} disabled={isRedeeming} style={{
                padding: '10px 24px', border: '1px solid #ddd', background: 'white',
                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666', fontWeight: 600,
              }}>Batal</button>
              <button onClick={handleRedeem} disabled={isRedeeming} style={{
                padding: '10px 24px', border: 'none',
                background: isRedeeming ? '#ccc' : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600,
                cursor: isRedeeming ? 'not-allowed' : 'pointer',
              }}>
                {isRedeeming ? 'Memproses...' : 'Konfirmasi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === QR CODE MODAL === */}
      {qrData && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000,
        }} onClick={() => { setQrData(null); if (countdownRef.current) clearInterval(countdownRef.current); }}>
          <div style={{
            background: 'white', borderRadius: 20, padding: 32, width: 380,
            maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            textAlign: 'center',
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700 }}>
              {countdown > 0 ? '🎉 QR Code Penukaran' : '⏰ QR Kedaluwarsa'}
            </h3>
            <p style={{ fontSize: 13, color: '#666', margin: '0 0 20px' }}>
              {countdown > 0
                ? `Tunjukkan QR ini ke petugas kopsis untuk "${qrData.menuName}"`
                : 'QR code ini sudah tidak berlaku. Poin akan dikembalikan.'
              }
            </p>

            {/* QR Image */}
            <div style={{
              padding: 16, background: countdown > 0 ? '#f9fafb' : '#fef2f2',
              borderRadius: 12, marginBottom: 16,
              opacity: countdown > 0 ? 1 : 0.4,
              transition: 'opacity 0.3s',
            }}>
              <img src={qrImageUrl} alt="QR Code" style={{ width: 250, height: 250 }} />
            </div>

            {/* Countdown */}
            <div style={{
              fontSize: 28, fontWeight: 800, fontFamily: "'Poppins', monospace",
              color: countdown > 60 ? '#059669' : countdown > 0 ? '#d97706' : '#dc2626',
              marginBottom: 8,
            }}>
              {countdown > 0 ? formatCountdown(countdown) : 'EXPIRED'}
            </div>
            <p style={{ fontSize: 11, color: '#999', margin: '0 0 16px' }}>
              {countdown > 0 ? 'Sisa waktu' : 'Poin telah dikembalikan secara otomatis'}
            </p>

            <button onClick={() => { setQrData(null); if (countdownRef.current) clearInterval(countdownRef.current); }} style={{
              padding: '10px 24px', border: '1px solid #ddd', background: 'white',
              borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666', fontWeight: 600,
            }}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PoinSaya;
