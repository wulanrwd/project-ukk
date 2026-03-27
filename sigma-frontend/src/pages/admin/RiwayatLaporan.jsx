import React, { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';
import api from '../../services/api';
import { useOutletContext } from 'react-router-dom';

const RiwayatLaporan = () => {
    const { searchTerm } = useOutletContext();
    const [reports, setReports] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await api.get('/reports');
            // Riwayat laporans means resolved / completed / rejected
            setReports(res.data.filter(r => r.status === 'resolved' || r.status === 'rejected'));
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredReports = reports.filter(r => 
        (r.title && r.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (r.id && r.id.toString().includes(searchTerm))
    );

    return (
        <section className="admin-table-card">
            <h2>Riwayat Laporan</h2>
            {isLoading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                </div>
            ) : (
                <table className="admin-table">
                    <thead>
                    <tr>
                        <th>ID Laporan</th>
                        <th>Judul</th>
                        <th>Jenis</th>
                        <th>Pelapor</th>
                        <th>Tanggal Selesai</th>
                        <th>Status Akhir</th>
                        <th>Aksi</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredReports.length > 0 ? (
                        filteredReports.map((report) => (
                        <tr key={report.id}>
                            <td className="font-medium text-gray-500">#{report.id}</td>
                            <td>{report.title || 'Tanpa Judul'}</td>
                            <td>{report.category?.name || '-'}</td>
                            <td>{report.user?.name || 'Anonim'}</td>
                            <td>{new Date(report.updated_at).toLocaleDateString('id-ID', {day:'2-digit', month:'short', year:'numeric'})}</td>
                            <td>
                                <span className={`status-badge status-${report.status === 'resolved' ? 'resolved' : 'rejected'}`} style={report.status === 'rejected' ? {backgroundColor:'#fee2e2', color:'#dc2626'}: {}}>
                                    {report.status === 'resolved' ? 'Selesai' : 'Ditolak'}
                                </span>
                            </td>
                            <td>
                                <div className="flex gap-2">
                                    <button 
                                      className="p-1.5 bg-gray-50 text-gray-600 rounded hover:bg-gray-200 transition"
                                      title="Detail Riwayat"
                                    >
                                      <Eye size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                        ))
                    ) : (
                        <tr>
                        <td colSpan="7" className="text-center py-8 text-gray-500 italic">Belum ada riwayat laporan yang diselesaikan.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            )}
        </section>
    );
};

export default RiwayatLaporan;
