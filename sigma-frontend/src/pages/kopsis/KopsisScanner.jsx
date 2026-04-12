import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import api from '../../services/api';

const KopsisScanner = () => {
    const [scanResult, setScanResult] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [error, setError] = useState('');
    const html5QrCodeRef = useRef(null);
    const containerRef = useRef(null);

    const startScanning = async () => {
        if (html5QrCodeRef.current) {
            try { await html5QrCodeRef.current.stop(); } catch {}
        }

        setScanResult(null);
        setError('');
        setIsScanning(true);

        try {
            const qrCode = new Html5Qrcode('qr-reader');
            html5QrCodeRef.current = qrCode;

            await qrCode.start(
                { facingMode: 'environment' },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                async (decodedText) => {
                    // Stop scanning immediately
                    try { await qrCode.stop(); } catch {}
                    setIsScanning(false);
                    await verifyToken(decodedText);
                },
                () => {} // ignore scan errors
            );
        } catch (err) {
            setError('Gagal mengakses kamera. Pastikan izin kamera diberikan.');
            setIsScanning(false);
        }
    };

    const stopScanning = async () => {
        if (html5QrCodeRef.current) {
            try { await html5QrCodeRef.current.stop(); } catch {}
        }
        setIsScanning(false);
    };

    const verifyToken = async (token) => {
        try {
            const res = await api.post('/redeem/verify', { qr_token: token });
            setScanResult({
                success: true,
                message: res.data.message,
                userName: res.data.user_name,
                menuName: res.data.menu_name,
                pointsSpent: res.data.points_spent,
            });
        } catch (err) {
            setScanResult({
                success: false,
                message: err.response?.data?.message || 'Token tidak valid',
            });
        }
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (html5QrCodeRef.current) {
                try { html5QrCodeRef.current.stop(); } catch {}
            }
        };
    }, []);

    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{
                background: 'rgba(255,255,255,0.05)', borderRadius: 20,
                padding: 28, marginBottom: 24,
            }}>
                <h2 style={{ color: 'white', margin: '0 0 8px', fontSize: 22, fontWeight: 700 }}>
                    📷 Scanner Penukaran
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', margin: '0 0 24px', fontSize: 14 }}>
                    Arahkan kamera ke QR code pengguna untuk memverifikasi penukaran
                </p>

                {/* QR Scanner container */}
                <div id="qr-reader" ref={containerRef} style={{
                    width: '100%', maxWidth: 400, margin: '0 auto 20px',
                    borderRadius: 16, overflow: 'hidden',
                    display: isScanning ? 'block' : 'none',
                }}></div>

                {error && (
                    <div style={{
                        padding: '12px 16px', borderRadius: 10, marginBottom: 16,
                        background: 'rgba(239,68,68,0.1)', color: '#fca5a5', fontSize: 13,
                    }}>{error}</div>
                )}

                {!isScanning ? (
                    <button onClick={startScanning} style={{
                        padding: '14px 32px', border: 'none',
                        background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                        color: 'white', borderRadius: 12, fontSize: 15, fontWeight: 600,
                        cursor: 'pointer', boxShadow: '0 8px 30px rgba(192,57,43,0.3)',
                    }}>
                        🔍 Mulai Scan QR
                    </button>
                ) : (
                    <button onClick={stopScanning} style={{
                        padding: '14px 32px', border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)', color: 'white',
                        borderRadius: 12, fontSize: 14, cursor: 'pointer',
                    }}>
                        ⏹ Berhenti
                    </button>
                )}
            </div>

            {/* Result Card */}
            {scanResult && (
                <div style={{
                    borderRadius: 20, padding: 28, marginBottom: 20,
                    background: scanResult.success
                        ? 'linear-gradient(135deg, #065f46, #047857)'
                        : 'linear-gradient(135deg, #991b1b, #dc2626)',
                    boxShadow: scanResult.success
                        ? '0 8px 30px rgba(6,95,70,0.3)'
                        : '0 8px 30px rgba(220,38,38,0.3)',
                }}>
                    <div style={{
                        width: 64, height: 64, borderRadius: '50%',
                        background: 'rgba(255,255,255,0.15)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 16px', fontSize: 32,
                    }}>
                        {scanResult.success ? '✅' : '❌'}
                    </div>
                    <h3 style={{ color: 'white', margin: '0 0 8px', fontSize: 20, fontWeight: 700 }}>
                        {scanResult.success ? 'Berhasil Diverifikasi!' : 'Gagal'}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, margin: '0 0 16px' }}>
                        {scanResult.message}
                    </p>
                    {scanResult.success && (
                        <div style={{
                            background: 'rgba(255,255,255,0.1)', borderRadius: 12,
                            padding: '16px 20px', textAlign: 'left',
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>Pengguna</span>
                                <span style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{scanResult.userName}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>Menu</span>
                                <span style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{scanResult.menuName}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>Poin Digunakan</span>
                                <span style={{ color: '#fbbf24', fontSize: 13, fontWeight: 700 }}>💎 {scanResult.pointsSpent}</span>
                            </div>
                        </div>
                    )}
                    <button onClick={() => { setScanResult(null); startScanning(); }} style={{
                        marginTop: 20, padding: '12px 28px', border: '1px solid rgba(255,255,255,0.3)',
                        background: 'rgba(255,255,255,0.1)', color: 'white',
                        borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    }}>
                        🔍 Scan Lagi
                    </button>
                </div>
            )}
        </div>
    );
};

export default KopsisScanner;
