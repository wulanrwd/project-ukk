import React, { useState, useEffect } from 'react';
import { Search, CheckCircle, XCircle, ShieldAlert, UserCheck, AlertTriangle, Eye, Filter } from 'lucide-react';
import api from '../../services/api';
import UserProfileModal from '../../components/UserProfileModal';

const VerifikasiPengguna = () => {
    const [pendingUsers, setPendingUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [actionUser, setActionUser] = useState(null); // { user, action: 'verify' | 'reject' }
    const [rejectReason, setRejectReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // New states for UserProfileModal and Filters
    const [selectedUser, setSelectedUser] = useState(null);
    const [localSearch, setLocalSearch] = useState('');
    const [filterRole, setFilterRole] = useState('');

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const fetchPendingUsers = async () => {
        setIsLoading(true);
        try {
            const res = await api.get('/admin/users/pending');
            setPendingUsers(res.data);
        } catch (error) {
            console.error('Error fetching pending users:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async () => {
        setIsSubmitting(true);
        try {
            if (actionUser.action === 'verify') {
                await api.post(`/admin/users/${actionUser.user.id}/verify`);
            } else if (actionUser.action === 'reject') {
                await api.post(`/admin/users/${actionUser.user.id}/reject`, { reason: rejectReason });
            }
            // Update UI list
            setPendingUsers(prev => prev.filter(u => u.id !== actionUser.user.id));
            setActionUser(null);
            setRejectReason('');
        } catch (error) {
            alert(error.response?.data?.message || 'Terjadi kesalahan');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderRoleDetails = (user) => {
        if (user.role === 'student') {
            return (
                <div className="mt-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-md border border-gray-200">
                    <p><strong>Kelas:</strong> {user.kelas || '-'}</p>
                    <p><strong>Jurusan:</strong> {user.jurusan || '-'}</p>
                </div>
            );
        } else if (user.role === 'teacher') {
            return (
                <div className="mt-2 text-sm text-gray-600 bg-orange-50 p-3 rounded-md border border-orange-200">
                    <p className="font-bold mb-1">Peran Mengajar:</p>
                    <ul className="list-disc pl-4 space-y-1">
                        {user.teacher_roles?.map((r, idx) => (
                            <li key={idx}>
                                {r.role_type === 'wali_kelas' ? `Wali Kelas (${r.kelas_diampu})` : `Guru Mapel (${r.mata_pelajaran})`}
                            </li>
                        ))}
                        {(!user.teacher_roles || user.teacher_roles.length === 0) && (
                            <li>Belum diatur</li>
                        )}
                    </ul>
                </div>
            );
        }
        return null;
    };

    const getRoleBadge = (role) => {
        if (role === 'student') return <span className="px-2 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-700 uppercase tracking-wide">Siswa</span>;
        if (role === 'teacher') return <span className="px-2 py-1 text-xs font-bold rounded-full bg-orange-100 text-orange-700 uppercase tracking-wide">Guru</span>;
        return null;
    };

    const filteredUsers = pendingUsers.filter(u => {
        const matchSearch = !localSearch || 
            u.name?.toLowerCase().includes(localSearch.toLowerCase()) || 
            u.identifier?.toLowerCase().includes(localSearch.toLowerCase());
        const matchRole = !filterRole || u.role === filterRole;
        return matchSearch && matchRole;
    });

    return (
        <>
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 m-0 flex items-center gap-2">
                        <ShieldAlert className="text-red-500" /> Verifikasi Pengguna
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Review dan setujui kelengkapan profil pengguna baru agar mereka dapat beraktivitas.</p>
                </div>
                
                {/* Search & Filter */}
                <div className="flex items-center gap-3 self-start md:self-end">
                    <div className="flex items-center bg-white border border-gray-300 rounded-lg px-3 py-2 w-64 shadow-sm focus-within:ring-2 focus-within:ring-red-500 focus-within:border-red-500 transition-all">
                        <Search size={16} className="text-gray-400 mr-2" />
                        <input 
                            type="text" 
                            placeholder="Cari nama..." 
                            value={localSearch}
                            onChange={(e) => setLocalSearch(e.target.value)}
                            className="bg-transparent border-none outline-none text-sm w-full"
                        />
                    </div>
                    <div className="relative">
                        <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <select 
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none shadow-sm cursor-pointer"
                        >
                            <option value="">Semua Peran</option>
                            <option value="student">Siswa</option>
                            <option value="teacher">Guru</option>
                        </select>
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center p-12">
                    <div className="w-10 h-10 border-4 border-gray-200 border-t-red-500 rounded-full animate-spin"></div>
                </div>
            ) : pendingUsers.length === 0 ? (
                <div className="bg-white p-12 rounded-xl border border-gray-200 text-center shadow-sm">
                    <UserCheck size={48} className="mx-auto text-green-400 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Semua Bersih!</h3>
                    <p className="text-gray-500">Tidak ada pengguna yang menunggu verifikasi saat ini.</p>
                </div>
            ) : filteredUsers.length === 0 ? (
                <div className="bg-white p-12 rounded-xl border border-gray-200 text-center shadow-sm">
                    <Search size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Pencarian Tidak Ditemukan</h3>
                    <p className="text-gray-500">Tidak ada pengguna yang cocok dengan filter atau kata kunci pencarian Anda.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map(user => (
                        <div key={user.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                            <div className="p-5 flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500 border border-gray-200 overflow-hidden shrink-0">
                                            {user.profile_photo ? (
                                                <img src={`http://localhost:8000/storage/${user.profile_photo}`} alt="" className="w-full h-full object-cover" />
                                            ) : user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 line-clamp-1 m-0">{user.name}</h4>
                                            <span className="text-sm text-gray-500">{user.identifier}</span>
                                        </div>
                                    </div>
                                    {getRoleBadge(user.role)}
                                </div>
                                
                                {renderRoleDetails(user)}

                                {(!user.kelas && !user.teacher_roles?.length) && (
                                    <div className="mt-2 text-xs flex items-center gap-1 text-red-500 bg-red-50 p-2 rounded border border-red-100">
                                        <AlertTriangle size={14} /> Profil masih kosong / belum lengkap
                                    </div>
                                )}
                            </div>
                            
                            {/* Actions Group */}
                            <div>
                                <div className="px-4 py-3 border-t border-gray-100 flex justify-end">
                                    <button 
                                        onClick={() => setSelectedUser(user)}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1 transition-colors"
                                    >
                                        <Eye size={16} /> Lihat Profil Lengkap
                                    </button>
                                </div>
                                <div className="p-4 border-t border-gray-100 bg-gray-50 flex gap-3 rounded-b-xl">
                                    <button 
                                        onClick={() => setActionUser({ user, action: 'reject' })}
                                        className="flex-1 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-50 hover:border-red-300 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <XCircle size={16} /> Tolak
                                    </button>
                                    <button 
                                        onClick={() => setActionUser({ user, action: 'verify' })}
                                        className="flex-1 px-4 py-2 bg-green-500 border border-transparent text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
                                    >
                                        <CheckCircle size={16} /> Setujui
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Action Modal */}
            {actionUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => !isSubmitting && setActionUser(null)}>
                    <div className="bg-white rounded-xl max-w-md w-full overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className={`p-5 ${actionUser.action === 'verify' ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                            <h3 className="text-xl font-bold m-0 flex items-center gap-2">
                                {actionUser.action === 'verify' ? <CheckCircle /> : <XCircle />}
                                {actionUser.action === 'verify' ? 'Konfirmasi Verifikasi' : 'Tolak Profil'}
                            </h3>
                        </div>
                        <div className="p-6">
                            <p className="mb-4 text-gray-700">
                                {actionUser.action === 'verify' 
                                    ? `Apakah Anda yakin ingin memverifikasi profil ${actionUser.user.name}? Pengguna akan diizinkan untuk membuat laporan.` 
                                    : `Tolak profil ${actionUser.user.name} dan minta revisi?`
                                }
                            </p>

                            {actionUser.action === 'reject' && (
                                <div className="mb-4">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Alasan Penolakan (WAJIB):</label>
                                    <textarea 
                                        className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500" 
                                        rows="3"
                                        placeholder="Contoh: Nama tidak sesuai, pilih kelas yang benar..."
                                        value={rejectReason}
                                        onChange={(e) => setRejectReason(e.target.value)}
                                        autoFocus
                                    ></textarea>
                                </div>
                            )}

                            <div className="flex gap-3 justify-end mt-6">
                                <button 
                                    onClick={() => setActionUser(null)}
                                    disabled={isSubmitting}
                                    className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    Batal
                                </button>
                                <button 
                                    onClick={handleAction}
                                    disabled={isSubmitting || (actionUser.action === 'reject' && !rejectReason.trim())}
                                    className={`px-5 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                                        actionUser.action === 'verify' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                                    }`}
                                >
                                    {isSubmitting ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    ) : null}
                                    {actionUser.action === 'verify' ? 'Ya, Verifikasi' : 'Ya, Tolak'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* User Profile Modal */}
            <UserProfileModal user={selectedUser} onClose={() => setSelectedUser(null)} />
        </>
    );
};

export default VerifikasiPengguna;
