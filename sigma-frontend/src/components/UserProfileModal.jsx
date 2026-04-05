import React, { useState } from 'react';
import { X, User as UserIcon, BookOpen, GraduationCap, XCircle } from 'lucide-react';

const UserProfileModal = ({ user, onClose }) => {
    const [expandedPhoto, setExpandedPhoto] = useState(false);

    if (!user) return null;

    const getRoleBadge = (role) => {
        if (role === 'student') return <span className="px-3 py-1 text-sm font-bold rounded-full bg-blue-100 text-blue-700 uppercase tracking-wide">Siswa</span>;
        if (role === 'teacher') return <span className="px-3 py-1 text-sm font-bold rounded-full bg-orange-100 text-orange-700 uppercase tracking-wide">Guru</span>;
        if (['admin', 'tatib', 'bk', 'sarpras', 'osis'].includes(role)) return <span className="px-3 py-1 text-sm font-bold rounded-full bg-red-100 text-red-700 uppercase tracking-wide">Admin</span>;
        return <span className="px-3 py-1 text-sm font-bold rounded-full bg-gray-100 text-gray-700 uppercase tracking-wide">{role}</span>;
    };

    const getStatusBadge = (status) => {
        if (status === 'verified') return <span className="px-2 py-1 text-xs font-bold rounded bg-green-100 text-green-700">Terverifikasi</span>;
        if (status === 'pending') return <span className="px-2 py-1 text-xs font-bold rounded bg-yellow-100 text-yellow-700">Menunggu</span>;
        if (status === 'rejected') return <span className="px-2 py-1 text-xs font-bold rounded bg-red-100 text-red-700">Ditolak</span>;
        return null;
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="bg-gradient-to-r from-red-600 to-red-500 p-6 text-white relative">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/20 p-1 rounded-full transition-all"
                    >
                        <X size={24} />
                    </button>
                    <div className="flex items-center gap-4">
                        <div 
                            className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-red-500 text-3xl font-bold border-4 border-white/20 shadow-lg cursor-pointer overflow-hidden flex-shrink-0"
                            onClick={() => user.profile_photo && setExpandedPhoto(true)}
                            title={user.profile_photo ? "Perbesar foto" : ""}
                        >
                            {user.profile_photo ? (
                                <img src={`http://localhost:8000/storage/${user.profile_photo}`} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                user.name.charAt(0).toUpperCase()
                            )}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold m-0 text-white tracking-tight leading-tight">{user.name}</h2>
                            <p className="text-red-100 mt-1 flex items-center gap-2">
                                {user.identifier}
                                {getStatusBadge(user.status)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Peran Akun</p>
                            <div>{getRoleBadge(user.role)}</div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Terdaftar Pada</p>
                            <p className="font-semibold text-gray-700">{new Date(user.created_at).toLocaleDateString('id-ID', { year:'numeric', month:'long', day:'numeric' })}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 uppercase tracking-wide">
                            <UserIcon size={16} className="text-red-500" /> Informasi Pribadi
                        </h3>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3">
                            <div className="grid grid-cols-3 gap-2">
                                <span className="text-sm text-gray-500 font-medium">Email</span>
                                <span className="col-span-2 text-sm font-semibold text-gray-800">{user.email || '-'}</span>
                            </div>
                            
                            {user.role === 'student' && (
                                <>
                                    <div className="grid grid-cols-3 gap-2">
                                        <span className="text-sm text-gray-500 font-medium">Kelas</span>
                                        <span className="col-span-2 text-sm font-semibold text-gray-800">{user.kelas || '-'}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <span className="text-sm text-gray-500 font-medium">Jurusan</span>
                                        <span className="col-span-2 text-sm font-semibold text-gray-800">{user.jurusan || '-'}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {user.role === 'teacher' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 uppercase tracking-wide">
                                <GraduationCap size={16} className="text-red-500" /> Peran Mengajar
                            </h3>
                            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                                {user.teacher_roles && user.teacher_roles.length > 0 ? (
                                    <ul className="space-y-3">
                                        {user.teacher_roles.map((r, idx) => (
                                            <li key={idx} className="flex flex-col">
                                                <span className="text-xs font-bold uppercase text-orange-600 flex items-center gap-1"><BookOpen size={12}/> {r.role_type === 'wali_kelas' ? 'Wali Kelas' : 'Guru Mata Pelajaran'}</span>
                                                <span className="font-semibold text-gray-800 mt-0.5">
                                                    {r.role_type === 'wali_kelas' ? `Kelas ${r.kelas_diampu}` : `${r.mata_pelajaran}`}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-gray-500 italic">Belum mengatur peran mengajar.</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Expanded Photo View Modal */}
            {expandedPhoto && user.profile_photo && (
                <div 
                    className="fixed inset-0 z-[10000] bg-black/95 flex flex-col items-center justify-center backdrop-blur-md transition-opacity"
                    onClick={(e) => {
                        e.stopPropagation();
                        setExpandedPhoto(false);
                    }}
                >
                    <button 
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
                        onClick={() => setExpandedPhoto(false)}
                    >
                        <XCircle size={36} />
                    </button>
                    <img 
                        src={`http://localhost:8000/storage/${user.profile_photo}`} 
                        alt="Profile Full" 
                        className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl scale-100 transition-transform duration-300"
                        onClick={(e) => e.stopPropagation()} 
                    />
                    <div className="text-white mt-6 text-lg font-medium tracking-wide">{user.name}</div>
                </div>
            )}
        </div>
    );
};

export default UserProfileModal;
