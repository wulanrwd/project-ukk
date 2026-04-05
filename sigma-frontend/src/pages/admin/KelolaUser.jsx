import React, { useState, useEffect } from 'react';
import { Search, Plus, Trash2, X, UserPlus, Users, Shield, Eye, EyeOff } from 'lucide-react';
import api from '../../services/api';
import { useOutletContext } from 'react-router-dom';
import UserProfileModal from '../../components/UserProfileModal';

const ROLE_LABELS = {
    admin: 'Super Admin',
    tatib: 'Admin Tatib',
    bk: 'Admin BK',
    sarpras: 'Admin Sarpras',
    osis: 'Admin OSIS',
    student: 'Siswa',
    teacher: 'Guru',
};

const ROLE_COLORS = {
    admin: { bg: '#fef2f2', color: '#dc2626' },
    tatib: { bg: '#fffbeb', color: '#d97706' },
    bk: { bg: '#eff6ff', color: '#3b82f6' },
    sarpras: { bg: '#ecfdf5', color: '#059669' },
    osis: { bg: '#f5f3ff', color: '#7c3aed' },
    student: { bg: '#f3f4f6', color: '#4b5563' },
    teacher: { bg: '#fef3c7', color: '#92400e' },
};

const ADMIN_ROLES = [
    { value: 'tatib', label: 'Admin Tatib' },
    { value: 'bk', label: 'Admin BK' },
    { value: 'sarpras', label: 'Admin Sarpras' },
    { value: 'osis', label: 'Admin OSIS' },
    { value: 'admin', label: 'Super Admin' },
];

const KelolaUser = () => {
    const { searchTerm } = useOutletContext();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
    const [localSearch, setLocalSearch] = useState('');
    const [filterRole, setFilterRole] = useState('');

    // Add Admin Modal
    const [showAddModal, setShowAddModal] = useState(false);
    const [newAdmin, setNewAdmin] = useState({ name: '', identifier: '', email: '', password: '', role: 'tatib' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Delete Confirmation
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Profile Modal
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [activeTab]);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const res = await api.get('/admin/users', { params: { type: activeTab } });
            setUsers(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateAdmin = async () => {
        setIsSubmitting(true);
        setSubmitMessage('');
        try {
            await api.post('/admin/users', newAdmin);
            setSubmitMessage('Admin berhasil ditambahkan!');
            setNewAdmin({ name: '', identifier: '', email: '', password: '', role: 'tatib' });
            setTimeout(() => {
                setShowAddModal(false);
                setSubmitMessage('');
                if (activeTab === 'admin') fetchUsers();
            }, 1000);
        } catch (error) {
            const msg = error.response?.data?.message || 'Gagal menambahkan admin';
            const errors = error.response?.data?.errors;
            if (errors) {
                const firstError = Object.values(errors)[0];
                setSubmitMessage(Array.isArray(firstError) ? firstError[0] : firstError);
            } else {
                setSubmitMessage(msg);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteUser = async (id) => {
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(prev => prev.filter(u => u.id !== id));
            setDeleteTarget(null);
        } catch (error) {
            alert(error.response?.data?.message || 'Gagal menghapus user');
        }
    };

    // Combine global search from header and local search
    const combinedSearch = localSearch || searchTerm || '';

    const filteredUsers = users.filter(u => {
        const matchSearch = !combinedSearch ||
            u.name?.toLowerCase().includes(combinedSearch.toLowerCase()) ||
            u.identifier?.toLowerCase().includes(combinedSearch.toLowerCase()) ||
            u.email?.toLowerCase().includes(combinedSearch.toLowerCase());

        const matchRole = !filterRole || u.role === filterRole;

        return matchSearch && matchRole;
    });

    const getRoleBadge = (role) => {
        const colors = ROLE_COLORS[role] || ROLE_COLORS.student;
        return (
            <span style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                backgroundColor: colors.bg, color: colors.color, textTransform: 'uppercase',
                letterSpacing: '0.3px'
            }}>
                {ROLE_LABELS[role] || role}
            </span>
        );
    };

    const roleFilterOptions = activeTab === 'user'
        ? [{ value: '', label: 'Semua Role' }, { value: 'student', label: 'Siswa' }, { value: 'teacher', label: 'Guru' }]
        : [{ value: '', label: 'Semua Role' }, ...ADMIN_ROLES.map(r => ({ value: r.value, label: r.label }))];

    return (
        <>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, marginBottom: 24 }}>
                <button
                    onClick={() => { setActiveTab('user'); setFilterRole(''); setLocalSearch(''); }}
                    style={{
                        padding: '12px 28px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                        border: 'none', borderBottom: activeTab === 'user' ? '3px solid #e03131' : '3px solid transparent',
                        background: activeTab === 'user' ? '#fff5f5' : 'transparent',
                        color: activeTab === 'user' ? '#e03131' : '#6b7280',
                        borderRadius: '10px 10px 0 0', transition: 'all 0.2s',
                        display: 'flex', alignItems: 'center', gap: 8
                    }}
                >
                    <Users size={18} /> Daftar User
                </button>
                <button
                    onClick={() => { setActiveTab('admin'); setFilterRole(''); setLocalSearch(''); }}
                    style={{
                        padding: '12px 28px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                        border: 'none', borderBottom: activeTab === 'admin' ? '3px solid #e03131' : '3px solid transparent',
                        background: activeTab === 'admin' ? '#fff5f5' : 'transparent',
                        color: activeTab === 'admin' ? '#e03131' : '#6b7280',
                        borderRadius: '10px 10px 0 0', transition: 'all 0.2s',
                        display: 'flex', alignItems: 'center', gap: 8
                    }}
                >
                    <Shield size={18} /> Daftar Admin Divisi
                </button>
            </div>

            <section className="admin-table-card">
                {/* Header & Controls */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                    <div>
                        <h2 style={{ margin: 0 }}>
                            {activeTab === 'user' ? 'Daftar Pengguna' : 'Daftar Admin Divisi'}
                        </h2>
                        <p style={{ fontSize: 13, color: '#999', margin: '4px 0 0' }}>
                            {filteredUsers.length} {activeTab === 'user' ? 'pengguna' : 'admin'} ditemukan
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        {/* Local search */}
                        <div style={{
                            display: 'flex', alignItems: 'center', background: '#f9fafb',
                            border: '1.5px solid #e5e7eb', borderRadius: 10, padding: '6px 12px', gap: 6,
                            width: 240
                        }}>
                            <Search size={16} color="#999" />
                            <input
                                type="text"
                                placeholder="Cari nama / ID..."
                                value={localSearch}
                                onChange={(e) => setLocalSearch(e.target.value)}
                                style={{
                                    border: 'none', outline: 'none', background: 'transparent',
                                    fontSize: 13, width: '100%'
                                }}
                            />
                        </div>
                        {/* Role filter */}
                        <select
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                            style={{
                                padding: '8px 12px', borderRadius: 10, border: '1.5px solid #e5e7eb',
                                fontSize: 13, outline: 'none', backgroundColor: 'white', cursor: 'pointer'
                            }}
                        >
                            {roleFilterOptions.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        {/* Add Admin Button */}
                        {activeTab === 'admin' && (
                            <button
                                onClick={() => { setShowAddModal(true); setSubmitMessage(''); }}
                                style={{
                                    padding: '8px 18px', borderRadius: 10, border: 'none',
                                    background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                    color: 'white', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s',
                                    boxShadow: '0 2px 8px rgba(224,49,49,0.3)'
                                }}
                            >
                                <Plus size={16} /> Tambah Admin
                            </button>
                        )}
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
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nama</th>
                                <th>Username / ID</th>
                                <th>Email</th>
                                <th>Role</th>
                                {activeTab === 'user' && <th>Laporan</th>}
                                <th style={{ textAlign: 'center' }}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                    <tr key={user.id}>
                                        <td style={{ fontWeight: 600, color: '#999' }}>#{user.id}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                <div style={{
                                                    width: 34, height: 34, borderRadius: '50%',
                                                    background: '#f3f4f6', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    color: '#9ca3af', fontSize: 14, fontWeight: 700,
                                                    border: '1px solid #e5e7eb', flexShrink: 0,
                                                    overflow: 'hidden'
                                                }}>
                                                    {user.profile_photo ? (
                                                        <img
                                                            src={`http://localhost:8000/storage/${user.profile_photo}`}
                                                            alt=""
                                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                        />
                                                    ) : (
                                                        user.name?.charAt(0).toUpperCase()
                                                    )}
                                                </div>
                                                <span style={{ fontWeight: 500 }}>{user.name}</span>
                                            </div>
                                        </td>
                                        <td style={{ fontSize: 13, color: '#666' }}>{user.identifier}</td>
                                        <td style={{ fontSize: 13, color: '#666' }}>{user.email || '-'}</td>
                                        <td>{getRoleBadge(user.role)}</td>
                                        {activeTab === 'user' && (
                                            <td>
                                                <span style={{
                                                    padding: '3px 10px', borderRadius: 6,
                                                    fontSize: 12, fontWeight: 600,
                                                    background: '#f3f4f6', color: '#4b5563'
                                                }}>
                                                    {user.reports_count || 0} laporan
                                                </span>
                                            </td>
                                        )}
                                        <td>
                                            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                                                <button
                                                    onClick={() => setSelectedUser(user)}
                                                    style={{
                                                        padding: '6px 12px', background: '#eff6ff', color: '#3b82f6',
                                                        border: 'none', borderRadius: 8, cursor: 'pointer',
                                                        fontSize: 12, fontWeight: 600, display: 'flex',
                                                        alignItems: 'center', gap: 4, transition: 'all 0.2s'
                                                    }}
                                                    title="Lihat Profil"
                                                >
                                                    <Eye size={14} /> Lihat
                                                </button>
                                                {activeTab === 'admin' && user.role === 'admin' ? null : (
                                                    <button
                                                        onClick={() => setDeleteTarget(user)}
                                                        style={{
                                                            padding: '6px 12px', background: '#fef2f2', color: '#dc2626',
                                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                                            fontSize: 12, fontWeight: 600, display: 'flex',
                                                            alignItems: 'center', gap: 4, transition: 'all 0.2s'
                                                        }}
                                                        title="Hapus User"
                                                    >
                                                        <Trash2 size={14} /> Hapus
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={activeTab === 'user' ? 7 : 6} style={{
                                        textAlign: 'center', padding: '48px 0', color: '#999', fontStyle: 'italic'
                                    }}>
                                        Tidak ada {activeTab === 'user' ? 'pengguna' : 'admin'} ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </section>

            {/* Add Admin Modal */}
            {showAddModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000
                }} onClick={() => setShowAddModal(false)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 480,
                        maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{
                                    width: 40, height: 40, borderRadius: 10,
                                    background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <UserPlus size={20} color="white" />
                                </div>
                                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Tambah Admin Baru</h3>
                            </div>
                            <button onClick={() => setShowAddModal(false)} style={{
                                background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4
                            }}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ display: 'grid', gap: 14 }}>
                            <div>
                                <label style={labelStyle}>Nama Lengkap *</label>
                                <input
                                    type="text"
                                    value={newAdmin.name}
                                    onChange={(e) => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="Masukkan nama lengkap"
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Username / NIP *</label>
                                <input
                                    type="text"
                                    value={newAdmin.identifier}
                                    onChange={(e) => setNewAdmin(prev => ({ ...prev, identifier: e.target.value }))}
                                    placeholder="Username untuk login"
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Email (opsional)</label>
                                <input
                                    type="email"
                                    value={newAdmin.email}
                                    onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
                                    placeholder="email@sekolah.sch.id"
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Password *</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={newAdmin.password}
                                        onChange={(e) => setNewAdmin(prev => ({ ...prev, password: e.target.value }))}
                                        placeholder="Min. 6 karakter"
                                        style={{ ...inputStyle, paddingRight: 40 }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                                            background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4
                                        }}
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label style={labelStyle}>Role / Divisi *</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                    {ADMIN_ROLES.map(role => (
                                        <button
                                            key={role.value}
                                            onClick={() => setNewAdmin(prev => ({ ...prev, role: role.value }))}
                                            style={{
                                                padding: '10px 14px', borderRadius: 10, cursor: 'pointer',
                                                fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                                                border: newAdmin.role === role.value ? '2px solid #e03131' : '2px solid #e5e7eb',
                                                background: newAdmin.role === role.value ? '#fff5f5' : 'white',
                                                color: newAdmin.role === role.value ? '#e03131' : '#666',
                                                textAlign: 'center'
                                            }}
                                        >
                                            {role.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {submitMessage && (
                            <div style={{
                                padding: '8px 14px', borderRadius: 8, marginTop: 14, fontSize: 13,
                                background: submitMessage.includes('berhasil') ? '#ecfdf5' : '#fef2f2',
                                color: submitMessage.includes('berhasil') ? '#059669' : '#dc2626'
                            }}>
                                {submitMessage}
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
                            <button onClick={() => setShowAddModal(false)} style={{
                                padding: '10px 20px', border: '1px solid #ddd', background: 'white',
                                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666'
                            }}>
                                Batal
                            </button>
                            <button
                                onClick={handleCreateAdmin}
                                disabled={isSubmitting || !newAdmin.name || !newAdmin.identifier || !newAdmin.password}
                                style={{
                                    padding: '10px 24px', border: 'none',
                                    background: (isSubmitting || !newAdmin.name || !newAdmin.identifier || !newAdmin.password)
                                        ? '#ccc' : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                    color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600,
                                    cursor: (isSubmitting || !newAdmin.name || !newAdmin.identifier || !newAdmin.password)
                                        ? 'not-allowed' : 'pointer',
                                    display: 'flex', alignItems: 'center', gap: 6,
                                    boxShadow: '0 2px 8px rgba(224,49,49,0.3)'
                                }}
                            >
                                <UserPlus size={14} />
                                {isSubmitting ? 'Menyimpan...' : 'Tambah Admin'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteTarget && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000
                }} onClick={() => setDeleteTarget(null)}>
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
                        <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>Hapus {deleteTarget.name}?</h3>
                        <p style={{ color: '#666', fontSize: 14, margin: '0 0 6px' }}>
                            Role: {getRoleBadge(deleteTarget.role)}
                        </p>
                        <p style={{ color: '#999', fontSize: 13, margin: '0 0 24px' }}>
                            User yang dihapus tidak bisa dikembalikan beserta semua data laporannya.
                        </p>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                            <button onClick={() => setDeleteTarget(null)} style={{
                                padding: '10px 24px', border: '1px solid #ddd', background: 'white',
                                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666', fontWeight: 600
                            }}>
                                Batal
                            </button>
                            <button onClick={() => handleDeleteUser(deleteTarget.id)} style={{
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

            {/* Profile Modal */}
            <UserProfileModal user={selectedUser} onClose={() => setSelectedUser(null)} />
        </>
    );
};

const labelStyle = {
    display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6
};

const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1.5px solid #e5e7eb', fontSize: 14, outline: 'none',
    fontFamily: 'inherit', boxSizing: 'border-box',
    transition: 'border-color 0.2s'
};

export default KelolaUser;
