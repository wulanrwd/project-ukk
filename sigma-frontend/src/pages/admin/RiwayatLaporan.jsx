import React, { useState, useEffect } from 'react';
import { Eye, Trash2, Filter, X, ChevronLeft, ChevronRight, RotateCcw, Download } from 'lucide-react';
import api from '../../services/api';
import { useOutletContext } from 'react-router-dom';

const STATUS_OPTIONS = [
    { value: '', label: 'Semua Status' },
    { value: 'pending', label: 'Baru' },
    { value: 'in_progress', label: 'Diproses' },
    { value: 'resolved', label: 'Selesai' },
    { value: 'rejected', label: 'Ditolak' },
];

const DIVISI_OPTIONS = [
    { value: '', label: 'Semua Divisi' },
    { value: 'sarpras', label: 'Sarpras' },
    { value: 'tatib', label: 'Tatib' },
    { value: 'bk', label: 'BK' },
    { value: 'osis', label: 'OSIS' },
    { value: 'it', label: 'IT' },
    { value: 'admin', label: 'Admin' },
];

const STATUS_BADGE_STYLES = {
    pending: { bg: '#eef2ff', color: '#4f46e5', label: 'Baru' },
    in_progress: { bg: '#fef3c7', color: '#d97706', label: 'Diproses' },
    resolved: { bg: '#ecfdf5', color: '#059669', label: 'Selesai' },
    rejected: { bg: '#fee2e2', color: '#dc2626', label: 'Ditolak' },
};

const ITEMS_PER_PAGE = 8;

const RiwayatLaporan = () => {
    const { searchTerm } = useOutletContext();
    const [reports, setReports] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    // Filters
    const [filterStatus, setFilterStatus] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [filterDivisi, setFilterDivisi] = useState('');

    // Modal
    const [selectedReport, setSelectedReport] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

    useEffect(() => {
        fetchReports();
        fetchCategories();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await api.get('/reports');
            setReports(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await api.get('/categories');
            setCategories(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/reports/${id}`);
            setReports(prev => prev.filter(r => r.id !== id));
            setShowDeleteConfirm(null);
        } catch (error) {
            console.error(error);
            alert('Gagal menghapus laporan');
        }
    };

    const handleOpenDetail = (report) => {
        setSelectedReport(report);
        setShowDetailModal(true);
    };

    const resetFilters = () => {
        setFilterStatus('');
        setFilterCategory('');
        setFilterDivisi('');
        setCurrentPage(1);
    };

    const hasFilters = filterStatus || filterCategory || filterDivisi;

    // Apply filters
    const filteredReports = reports.filter(r => {
        // Search
        const matchSearch = !searchTerm || 
            (r.title && r.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (r.id && r.id.toString().includes(searchTerm));
        
        // Status filter
        const matchStatus = !filterStatus || r.status === filterStatus;
        
        // Category filter
        const matchCategory = !filterCategory || r.category_id?.toString() === filterCategory;

        // Divisi filter
        const matchDivisi = !filterDivisi || r.category?.handled_by === filterDivisi;
        
        return matchSearch && matchStatus && matchCategory && matchDivisi;
    });

    // Pagination
    const totalPages = Math.ceil(filteredReports.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedReports = filteredReports.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    const getStatusBadge = (status) => {
        const s = STATUS_BADGE_STYLES[status] || STATUS_BADGE_STYLES.pending;
        return (
            <span style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                backgroundColor: s.bg, color: s.color
            }}>
                {s.label}
            </span>
        );
    };

    const categoryOptions = [
        { value: '', label: 'Semua Kategori' },
        ...categories.map(c => ({ value: c.id.toString(), label: c.name }))
    ];

    return (
        <>
            <section className="admin-table-card">
                {/* Filter Section */}
                <div style={{
                    background: 'linear-gradient(135deg, #fff5f5, #ffe8e8)',
                    borderRadius: 12, padding: '16px 20px', marginBottom: 24,
                    border: '1px solid #fecaca'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#e03131', fontWeight: 600, fontSize: 14 }}>
                            <Filter size={16} /> Filter Laporan
                        </div>
                        <button
                            onClick={async () => {
                                try {
                                    const params = new URLSearchParams();
                                    if (filterStatus) params.append('status', filterStatus);
                                    if (filterCategory) params.append('category', filterCategory);
                                    if (filterDivisi) params.append('divisi', filterDivisi);
                                    if (searchTerm) params.append('search', searchTerm);
                                    const response = await api.get(`/admin/riwayat/export?${params.toString()}`, {
                                        responseType: 'blob',
                                    });
                                    const url = window.URL.createObjectURL(new Blob([response.data]));
                                    const link = document.createElement('a');
                                    link.href = url;
                                    link.setAttribute('download', `laporan_sigma_${new Date().toISOString().slice(0,10)}.xlsx`);
                                    document.body.appendChild(link);
                                    link.click();
                                    link.remove();
                                    window.URL.revokeObjectURL(url);
                                } catch (error) {
                                    console.error('Export error:', error);
                                    alert('Gagal mengexport laporan');
                                }
                            }}
                            style={{
                                padding: '8px 16px', borderRadius: 8,
                                border: '1.5px solid #059669', background: '#ecfdf5',
                                color: '#059669', fontSize: 13, fontWeight: 600,
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                                transition: 'all 0.2s',
                            }}
                        >
                            <Download size={14} /> Export Excel
                        </button>
                    </div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 160 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>Status</label>
                            <select 
                                value={filterStatus} 
                                onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                                style={{
                                    width: '100%', padding: '8px 12px', borderRadius: 8,
                                    border: '1.5px solid #e5e7eb', fontSize: 13, outline: 'none',
                                    backgroundColor: 'white', cursor: 'pointer'
                                }}
                            >
                                {STATUS_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ flex: 1, minWidth: 160 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>Kategori</label>
                            <select 
                                value={filterCategory} 
                                onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}
                                style={{
                                    width: '100%', padding: '8px 12px', borderRadius: 8,
                                    border: '1.5px solid #e5e7eb', fontSize: 13, outline: 'none',
                                    backgroundColor: 'white', cursor: 'pointer'
                                }}
                            >
                                {categoryOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ flex: 1, minWidth: 160 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>Divisi</label>
                            <select 
                                value={filterDivisi} 
                                onChange={(e) => { setFilterDivisi(e.target.value); setCurrentPage(1); }}
                                style={{
                                    width: '100%', padding: '8px 12px', borderRadius: 8,
                                    border: '1.5px solid #e5e7eb', fontSize: 13, outline: 'none',
                                    backgroundColor: 'white', cursor: 'pointer'
                                }}
                            >
                                {DIVISI_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {hasFilters && (
                                <button onClick={resetFilters} style={{
                                    padding: '8px 16px', borderRadius: 8, border: '1.5px solid #e5e7eb',
                                    background: 'white', color: '#666', fontSize: 13, fontWeight: 600,
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
                                    transition: 'all 0.2s'
                                }}>
                                    <RotateCcw size={14} /> Reset
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Table */}
                {isLoading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                        <div style={{
                            width: 36, height: 36, border: '3px solid #f0e0dd', borderTopColor: '#e03131',
                            borderRadius: '50%', animation: 'spin 0.7s linear infinite'
                        }}></div>
                    </div>
                ) : (
                    <>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID Laporan</th>
                                    <th>Judul Masalah</th>
                                    <th>Kategori</th>
                                    <th>Tanggal Selesai</th>
                                    <th>Status</th>
                                    <th>Divisi</th>
                                    <th style={{ textAlign: 'center' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedReports.length > 0 ? (
                                    paginatedReports.map((report) => (
                                        <tr key={report.id}>
                                            <td style={{ fontWeight: 600, color: '#999' }}>-{String(report.id).padStart(3, '0')}</td>
                                            <td style={{ fontWeight: 500 }}>{report.title || 'Tanpa Judul'}</td>
                                            <td>{report.category?.name || '-'}</td>
                                            <td style={{ fontSize: 13, color: '#666' }}>
                                                {new Date(report.updated_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td>{getStatusBadge(report.status)}</td>
                                            <td>
                                                <span style={{
                                                    fontSize: 12, fontWeight: 700, textTransform: 'uppercase',
                                                    color: '#555', letterSpacing: '0.5px'
                                                }}>
                                                    {report.category?.handled_by || '-'}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                                                    <button 
                                                        onClick={() => handleOpenDetail(report)}
                                                        style={{
                                                            padding: '6px 8px', background: '#f3f4f6', color: '#555',
                                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                                            transition: 'all 0.2s'
                                                        }}
                                                        title="Detail Riwayat"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button 
                                                        onClick={() => setShowDeleteConfirm(report.id)}
                                                        style={{
                                                            padding: '6px 8px', background: '#fef2f2', color: '#dc2626',
                                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                                            transition: 'all 0.2s'
                                                        }}
                                                        title="Hapus Laporan"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: 'center', padding: '48px 0', color: '#999', fontStyle: 'italic' }}>
                                            {hasFilters ? 'Tidak ada laporan yang cocok dengan filter.' : 'Belum ada riwayat laporan.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div style={{
                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                gap: 4, marginTop: 20, padding: '12px 0'
                            }}>
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    style={{
                                        padding: '6px 12px', borderRadius: 8, border: '1px solid #e5e7eb',
                                        background: 'white', cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                                        fontSize: 13, color: currentPage === 1 ? '#ccc' : '#555',
                                        display: 'flex', alignItems: 'center', gap: 4
                                    }}
                                >
                                    <ChevronLeft size={14} /> Prev
                                </button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        style={{
                                            width: 32, height: 32, borderRadius: 8,
                                            border: page === currentPage ? 'none' : '1px solid #e5e7eb',
                                            background: page === currentPage ? '#e03131' : 'white',
                                            color: page === currentPage ? 'white' : '#555',
                                            fontSize: 13, fontWeight: 600, cursor: 'pointer'
                                        }}
                                    >
                                        {page}
                                    </button>
                                ))}
                                <button
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    style={{
                                        padding: '6px 12px', borderRadius: 8, border: '1px solid #e5e7eb',
                                        background: 'white', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                                        fontSize: 13, color: currentPage === totalPages ? '#ccc' : '#555',
                                        display: 'flex', alignItems: 'center', gap: 4
                                    }}
                                >
                                    Next <ChevronRight size={14} />
                                </button>
                            </div>
                        )}
                    </>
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
                                Detail Riwayat #{selectedReport.id}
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
                                <p style={{ margin: '4px 0 0', fontSize: 15, fontWeight: 500 }}>{selectedReport.title || 'Tanpa Judul'}</p>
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
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Status Akhir</label>
                                    <div style={{ marginTop: 4 }}>{getStatusBadge(selectedReport.status)}</div>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Tanggal Masuk</label>
                                    <p style={{ margin: '4px 0 0', fontSize: 14 }}>
                                        {new Date(selectedReport.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                                    </p>
                                </div>
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Tanggal Selesai</label>
                                    <p style={{ margin: '4px 0 0', fontSize: 14 }}>
                                        {new Date(selectedReport.updated_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                                    </p>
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
                            {selectedReport.photo_path && (
                                <div>
                                    <label style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase' }}>Bukti Foto</label>
                                    <img 
                                        src={`http://localhost:8000/storage/${selectedReport.photo_path}`} 
                                        alt="Bukti" 
                                        style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 10, marginTop: 4, border: '1px solid #e5e7eb' }}
                                        onError={(e) => { e.target.style.display = 'none'; }}
                                    />
                                </div>
                            )}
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
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000
                }} onClick={() => setShowDeleteConfirm(null)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 400,
                        maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                        textAlign: 'center'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{
                            width: 56, height: 56, borderRadius: '50%', background: '#fef2f2',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 16px'
                        }}>
                            <Trash2 size={24} color="#dc2626" />
                        </div>
                        <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>Hapus Laporan?</h3>
                        <p style={{ color: '#666', fontSize: 14, margin: '0 0 24px' }}>
                            Laporan yang dihapus tidak bisa dikembalikan. Yakin ingin melanjutkan?
                        </p>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                            <button onClick={() => setShowDeleteConfirm(null)} style={{
                                padding: '10px 24px', border: '1px solid #ddd', background: 'white',
                                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666', fontWeight: 600
                            }}>
                                Batal
                            </button>
                            <button onClick={() => handleDelete(showDeleteConfirm)} style={{
                                padding: '10px 24px', border: 'none',
                                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer'
                            }}>
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default RiwayatLaporan;
