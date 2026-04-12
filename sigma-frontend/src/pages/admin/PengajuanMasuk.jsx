import React, { useState, useEffect } from 'react';
import { Eye, Edit2, X, Send, CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react';
import api from '../../services/api';
import { useOutletContext, Link } from 'react-router-dom';
import ImageCarousel from '../../components/ImageCarousel';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Baru', color: '#3b82f6', bg: '#eff6ff', icon: AlertCircle },
  { value: 'in_progress', label: 'Diproses', color: '#d97706', bg: '#fffbeb', icon: Clock },
  { value: 'resolved', label: 'Selesai', color: '#059669', bg: '#ecfdf5', icon: CheckCircle2 },
  { value: 'rejected', label: 'Ditolak', color: '#dc2626', bg: '#fef2f2', icon: XCircle },
];

const PengajuanMasuk = () => {
    const { searchTerm } = useOutletContext();
    const [reports, setReports] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedReport, setSelectedReport] = useState(null);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const [responseText, setResponseText] = useState('');
    const [rejectionReason, setRejectionReason] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);
    const [updateMessage, setUpdateMessage] = useState('');

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await api.get('/reports');
            setReports(res.data.filter(r => r.status === 'pending' || r.status === 'in_progress'));
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenDetail = (report) => {
        setSelectedReport(report);
        setShowDetailModal(true);
    };

    const handleOpenStatusModal = (report) => {
        setSelectedReport(report);
        setNewStatus(report.status);
        setResponseText('');
        setRejectionReason('');
        setUpdateMessage('');
        setShowStatusModal(true);
    };

    const handleUpdateStatus = async () => {
        if (!selectedReport || !newStatus) return;
        // Require rejection reason when rejecting
        if (newStatus === 'rejected' && !rejectionReason) {
            setUpdateMessage('Pilih alasan penolakan');
            return;
        }
        setIsUpdating(true);
        setUpdateMessage('');
        try {
            const payload = {
                status: newStatus,
                response: responseText || null,
            };
            if (newStatus === 'rejected') {
                payload.rejection_reason = rejectionReason;
            }
            await api.patch(`/reports/${selectedReport.id}/status`, payload);
            setUpdateMessage('Status berhasil diperbarui!');
            setTimeout(() => {
                setShowStatusModal(false);
                setSelectedReport(null);
                fetchReports();
            }, 800);
        } catch (error) {
            setUpdateMessage(error.response?.data?.message || 'Gagal memperbarui status');
        } finally {
            setIsUpdating(false);
        }
    };

    const filteredReports = reports.filter(r => 
        (r.title && r.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (r.id && r.id.toString().includes(searchTerm))
    );

    const getStatusBadge = (status) => {
        const opt = STATUS_OPTIONS.find(s => s.value === status) || STATUS_OPTIONS[0];
        return (
            <span style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                backgroundColor: opt.bg, color: opt.color
            }}>
                {opt.label}
            </span>
        );
    };

    return (
        <>
            <section className="admin-table-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <div>
                        <h2 style={{ margin: 0 }}>Pengajuan Masuk</h2>
                        <p style={{ fontSize: 13, color: '#999', margin: '4px 0 0' }}>
                            Laporan yang memerlukan tindakan ({filteredReports.length})
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                        <div style={{
                            width: 36, height: 36, border: '3px solid #f0e0dd', borderTopColor: '#e03131',
                            borderRadius: '50%', animation: 'spin 0.7s linear infinite'
                        }}></div>
                    </div>
                ) : filteredReports.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px 0', color: '#999' }}>
                        <CheckCircle2 size={40} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
                        <p style={{ fontWeight: 600, fontSize: 15, color: '#666' }}>Tidak ada pengajuan yang perlu ditindak</p>
                        <p style={{ fontSize: 13 }}>Semua laporan sudah diproses</p>
                    </div>
                ) : (
                    <table className="admin-table">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Judul</th>
                            <th>Kategori</th>
                            <th>Pelapor</th>
                            <th>Tanggal</th>
                            <th>Status</th>
                            <th style={{ textAlign: 'center' }}>Aksi</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredReports.map((report) => (
                            <tr key={report.id}>
                                <td style={{ fontWeight: 600, color: '#666' }}>#{report.id}</td>
                                <td style={{ fontWeight: 500 }}>{report.title || 'Tanpa Judul'}</td>
                                <td>
                                    <span style={{
                                        padding: '3px 10px', borderRadius: 6,
                                        fontSize: 12, fontWeight: 500,
                                        backgroundColor: '#f3f4f6', color: '#4b5563'
                                    }}>{report.category?.name || '-'}</span>
                                </td>
                                <td>{report.is_anonymous ? 'Anonim' : (report.user?.name || 'Unknown')}</td>
                                <td style={{ fontSize: 13, color: '#666' }}>
                                    {new Date(report.created_at).toLocaleDateString('id-ID', {day:'2-digit', month:'short', year:'numeric'})}
                                </td>
                                <td>{getStatusBadge(report.status)}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                                        <button 
                                            onClick={() => handleOpenDetail(report)}
                                            style={{
                                                padding: '6px 10px', background: '#eff6ff', color: '#3b82f6',
                                                border: 'none', borderRadius: 8, cursor: 'pointer',
                                                display: 'flex', alignItems: 'center', gap: 4,
                                                fontSize: 12, fontWeight: 600, transition: 'all 0.2s'
                                            }}
                                            title="Lihat Detail"
                                        >
                                            <Eye size={14} /> Detail
                                        </button>
                                        <button 
                                            onClick={() => handleOpenStatusModal(report)}
                                            style={{
                                                padding: '6px 10px', background: '#ecfdf5', color: '#059669',
                                                border: 'none', borderRadius: 8, cursor: 'pointer',
                                                display: 'flex', alignItems: 'center', gap: 4,
                                                fontSize: 12, fontWeight: 600, transition: 'all 0.2s'
                                            }}
                                            title="Update Status"
                                        >
                                            <Edit2 size={14} /> Proses
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </section>

            {/* Detail Modal */}
            {showDetailModal && selectedReport && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000
                }} onClick={() => setShowDetailModal(false)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 560,
                        maxWidth: '90vw', maxHeight: '85vh', overflow: 'auto',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                                Detail Laporan #{selectedReport.id}
                            </h3>
                            <button onClick={() => setShowDetailModal(false)} style={{
                                background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4
                            }}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ display: 'grid', gap: 16 }}>
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Judul</label>
                                <p style={{ margin: '4px 0 0', fontSize: 15, fontWeight: 500 }}>{selectedReport.title}</p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Kategori</label>
                                    <p style={{ margin: '4px 0 0', fontSize: 14 }}>{selectedReport.category?.name}</p>
                                </div>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Ditangani oleh</label>
                                    <p style={{ margin: '4px 0 0', fontSize: 14, textTransform: 'uppercase', fontWeight: 600 }}>
                                        {selectedReport.category?.handled_by}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Pelapor</label>
                                    <p style={{ margin: '4px 0 0', fontSize: 14 }}>
                                        {selectedReport.is_anonymous ? 'Anonim' : (selectedReport.user?.name || 'Unknown')}
                                    </p>
                                </div>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Status</label>
                                    <div style={{ marginTop: 4 }}>{getStatusBadge(selectedReport.status)}</div>
                                </div>
                            </div>
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Deskripsi</label>
                                <p style={{
                                    margin: '4px 0 0', fontSize: 14, background: '#f9fafb', padding: 14,
                                    borderRadius: 10, border: '1px solid #e5e7eb', whiteSpace: 'pre-wrap', lineHeight: 1.6
                                }}>
                                    {selectedReport.description}
                                </p>
                            </div>
                            {(selectedReport.photo_paths?.length > 0 || selectedReport.photo_path) && (
                                <div>
                                    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase', marginBottom: 8 }}>Bukti Foto</label>
                                    <div style={{ marginTop: 4 }}>
                                        <ImageCarousel paths={selectedReport.photo_paths?.length > 0 ? selectedReport.photo_paths : selectedReport.photo_path} />
                                    </div>
                                </div>
                            )}

                            {/* Comments / Tanggapan */}
                            {selectedReport.comments && selectedReport.comments.length > 0 && (
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Tanggapan</label>
                                    {selectedReport.comments.map((c, i) => (
                                        <div key={i} style={{
                                            background: '#f0f9ff', padding: 12, borderRadius: 8,
                                            marginTop: 6, borderLeft: '3px solid #3b82f6'
                                        }}>
                                            <div style={{ fontSize: 12, color: '#3b82f6', fontWeight: 600 }}>{c.user?.name || 'Admin'}</div>
                                            <div style={{ fontSize: 14, color: '#333', marginTop: 4 }}>{c.body}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
                            <button onClick={() => {
                                setShowDetailModal(false);
                                handleOpenStatusModal(selectedReport);
                            }} style={{
                                padding: '10px 20px', background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                color: 'white', border: 'none', borderRadius: 10,
                                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: 6
                            }}>
                                <Edit2 size={14} /> Proses Laporan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Status Update Modal */}
            {showStatusModal && selectedReport && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000
                }} onClick={() => setShowStatusModal(false)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 480,
                        maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                                Update Status Laporan
                            </h3>
                            <button onClick={() => setShowStatusModal(false)} style={{
                                background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4
                            }}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ marginBottom: 16, padding: 12, background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb' }}>
                            <div style={{ fontSize: 13, color: '#999' }}>Laporan</div>
                            <div style={{ fontSize: 15, fontWeight: 600, color: '#333' }}>#{selectedReport.id} — {selectedReport.title}</div>
                        </div>

                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 8 }}>
                                Pilih Status Baru
                            </label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                {STATUS_OPTIONS.map(opt => {
                                    const Icon = opt.icon;
                                    const isSelected = newStatus === opt.value;
                                    return (
                                        <button key={opt.value} onClick={() => setNewStatus(opt.value)} style={{
                                            padding: '10px 14px', borderRadius: 10, cursor: 'pointer',
                                            display: 'flex', alignItems: 'center', gap: 8,
                                            fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                                            border: isSelected ? `2px solid ${opt.color}` : '2px solid #e5e7eb',
                                            background: isSelected ? opt.bg : 'white',
                                            color: isSelected ? opt.color : '#666',
                                        }}>
                                            <Icon size={16} />
                                            {opt.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Rejection Reason Dropdown — only shown when status is 'rejected' */}
                        {newStatus === 'rejected' && (
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 8 }}>
                                    Alasan Penolakan <span style={{ color: '#dc2626' }}>*</span>
                                </label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                    {[
                                        { value: 'unproven', label: 'Tidak terbukti setelah investigasi', pts: '0 poin', ptsColor: '#666' },
                                        { value: 'irrelevant', label: 'Laporan tidak relevan / salah kategori', pts: '-2 poin', ptsColor: '#d97706' },
                                        { value: 'fake', label: 'Laporan palsu / manipulatif', pts: '-10 poin', ptsColor: '#dc2626' },
                                    ].map(opt => (
                                        <button
                                            key={opt.value}
                                            type="button"
                                            onClick={() => setRejectionReason(opt.value)}
                                            style={{
                                                padding: '10px 14px', borderRadius: 10, cursor: 'pointer',
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                                                border: rejectionReason === opt.value ? '2px solid #dc2626' : '2px solid #e5e7eb',
                                                background: rejectionReason === opt.value ? '#fef2f2' : 'white',
                                                color: rejectionReason === opt.value ? '#dc2626' : '#555',
                                                textAlign: 'left',
                                            }}
                                        >
                                            <span>{opt.label}</span>
                                            <span style={{
                                                fontSize: 11, fontWeight: 700, color: opt.ptsColor,
                                                background: rejectionReason === opt.value ? 'rgba(220,38,38,0.1)' : '#f3f4f6',
                                                padding: '2px 8px', borderRadius: 6,
                                            }}>{opt.pts}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>
                                Tanggapan (opsional)
                            </label>
                            <textarea
                                value={responseText}
                                onChange={(e) => setResponseText(e.target.value)}
                                placeholder="Tuliskan tanggapan untuk pelapor..."
                                style={{
                                    width: '100%', minHeight: 100, padding: '10px 14px',
                                    border: '1.5px solid #e5e7eb', borderRadius: 10,
                                    fontSize: 14, outline: 'none', resize: 'vertical',
                                    fontFamily: 'inherit', boxSizing: 'border-box'
                                }}
                            />
                        </div>

                        {updateMessage && (
                            <div style={{
                                padding: '8px 14px', borderRadius: 8, marginBottom: 12, fontSize: 13,
                                background: updateMessage.includes('berhasil') ? '#ecfdf5' : '#fef2f2',
                                color: updateMessage.includes('berhasil') ? '#059669' : '#dc2626'
                            }}>
                                {updateMessage}
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                            <button onClick={() => setShowStatusModal(false)} style={{
                                padding: '10px 20px', border: '1px solid #ddd', background: 'white',
                                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666'
                            }}>
                                Batal
                            </button>
                            <button onClick={handleUpdateStatus} disabled={isUpdating || newStatus === selectedReport.status} style={{
                                padding: '10px 20px', border: 'none',
                                background: (isUpdating || newStatus === selectedReport.status) ? '#ccc' : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600,
                                cursor: (isUpdating || newStatus === selectedReport.status) ? 'not-allowed' : 'pointer',
                                display: 'flex', alignItems: 'center', gap: 6
                            }}>
                                <Send size={14} /> {isUpdating ? 'Memperbarui...' : 'Perbarui Status'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default PengajuanMasuk;
