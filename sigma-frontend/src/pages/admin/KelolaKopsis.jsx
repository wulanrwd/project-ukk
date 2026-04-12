import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Package } from 'lucide-react';
import api from '../../services/api';

const KelolaKopsis = () => {
    const [menus, setMenus] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editMenu, setEditMenu] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [formMessage, setFormMessage] = useState('');

    // Form state
    const [formData, setFormData] = useState({
        name: '', description: '', points_required: '', stock: '-1', is_active: true,
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => { fetchMenus(); }, []);

    const fetchMenus = async () => {
        try {
            const res = await api.get('/admin/kopsis-menus');
            setMenus(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const openAddForm = () => {
        setEditMenu(null);
        setFormData({ name: '', description: '', points_required: '', stock: '-1', is_active: true });
        setImageFile(null);
        setImagePreview('');
        setFormMessage('');
        setShowForm(true);
    };

    const openEditForm = (menu) => {
        setEditMenu(menu);
        setFormData({
            name: menu.name,
            description: menu.description || '',
            points_required: menu.points_required.toString(),
            stock: menu.stock.toString(),
            is_active: menu.is_active,
        });
        setImageFile(null);
        setImagePreview(menu.image_path ? `http://localhost:8000/storage/${menu.image_path}` : '');
        setFormMessage('');
        setShowForm(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setFormMessage('');

        try {
            const fd = new FormData();
            fd.append('name', formData.name);
            fd.append('description', formData.description);
            fd.append('points_required', formData.points_required);
            fd.append('stock', formData.stock);
            fd.append('is_active', formData.is_active ? '1' : '0');
            if (imageFile) fd.append('image', imageFile);

            if (editMenu) {
                // Update uses POST with _method override for FormData
                fd.append('_method', 'PUT');
                await api.post(`/admin/kopsis-menus/${editMenu.id}`, fd, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setFormMessage('Menu berhasil diperbarui!');
            } else {
                await api.post('/admin/kopsis-menus', fd, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setFormMessage('Menu berhasil ditambahkan!');
            }
            setTimeout(() => { setShowForm(false); fetchMenus(); }, 800);
        } catch (error) {
            setFormMessage(error.response?.data?.message || 'Gagal menyimpan menu');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/admin/kopsis-menus/${id}`);
            setMenus(prev => prev.filter(m => m.id !== id));
            setShowDeleteConfirm(null);
        } catch (error) {
            alert('Gagal menghapus menu');
        }
    };

    return (
        <>
            <section className="admin-table-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <div>
                        <h2 style={{ margin: 0 }}>Kelola Menu Kopsis</h2>
                        <p style={{ fontSize: 13, color: '#999', margin: '4px 0 0' }}>
                            Kelola menu makanan dan minuman yang bisa ditukar poin ({menus.length} menu)
                        </p>
                    </div>
                    <button onClick={openAddForm} style={{
                        padding: '10px 20px', background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                        color: 'white', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600,
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                        <Plus size={16} /> Tambah Menu
                    </button>
                </div>

                {isLoading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                        <div style={{
                            width: 36, height: 36, border: '3px solid #f0e0dd', borderTopColor: '#e03131',
                            borderRadius: '50%', animation: 'spin 0.7s linear infinite',
                        }}></div>
                    </div>
                ) : menus.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px 0', color: '#999' }}>
                        <Package size={40} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
                        <p style={{ fontWeight: 600, fontSize: 15, color: '#666' }}>Belum ada menu kopsis</p>
                        <p style={{ fontSize: 13 }}>Tambahkan menu untuk fitur penukaran poin</p>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 16,
                    }}>
                        {menus.map(menu => (
                            <div key={menu.id} style={{
                                background: 'white', borderRadius: 14, overflow: 'hidden',
                                border: '1px solid #e5e7eb', transition: 'all 0.2s',
                                opacity: menu.is_active ? 1 : 0.6,
                            }}>
                                <div style={{
                                    height: 120,
                                    background: menu.image_path
                                        ? `url(http://localhost:8000/storage/${menu.image_path}) center/cover`
                                        : 'linear-gradient(135deg, #fce8e6, #f8b4b4)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                                }}>
                                    {!menu.image_path && <span style={{ fontSize: 36 }}>🍕</span>}
                                    {!menu.is_active && (
                                        <span style={{
                                            position: 'absolute', top: 8, right: 8,
                                            background: '#ef4444', color: 'white', fontSize: 10,
                                            fontWeight: 700, padding: '2px 8px', borderRadius: 6,
                                        }}>NONAKTIF</span>
                                    )}
                                </div>
                                <div style={{ padding: '14px 18px' }}>
                                    <h4 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 4px' }}>{menu.name}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                        <span style={{ fontSize: 14, fontWeight: 700, color: '#d97706' }}>
                                            💎 {menu.points_required} pts
                                        </span>
                                        <span style={{ fontSize: 11, color: '#999' }}>
                                            Stok: {menu.stock === -1 ? '∞' : menu.stock}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button onClick={() => openEditForm(menu)} style={{
                                            flex: 1, padding: '6px 10px', background: '#eff6ff', color: '#3b82f6',
                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                            fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                                        }}>
                                            <Edit2 size={12} /> Edit
                                        </button>
                                        <button onClick={() => setShowDeleteConfirm(menu.id)} style={{
                                            padding: '6px 10px', background: '#fef2f2', color: '#dc2626',
                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                            fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
                                        }}>
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Add/Edit Modal */}
            {showForm && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000,
                }} onClick={() => !isSaving && setShowForm(false)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 480,
                        maxWidth: '90vw', maxHeight: '85vh', overflow: 'auto',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                                {editMenu ? 'Edit Menu Kopsis' : 'Tambah Menu Kopsis'}
                            </h3>
                            <button onClick={() => setShowForm(false)} style={{
                                background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 4,
                            }}><X size={20} /></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: 14 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>
                                    Nama Menu <span style={{ color: '#dc2626' }}>*</span>
                                </label>
                                <input type="text" value={formData.name} required
                                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                                    style={{
                                        width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb',
                                        borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box',
                                    }}
                                />
                            </div>
                            <div style={{ marginBottom: 14 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Deskripsi</label>
                                <textarea value={formData.description}
                                    onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                                    style={{
                                        width: '100%', minHeight: 60, padding: '10px 14px', border: '1.5px solid #e5e7eb',
                                        borderRadius: 10, fontSize: 14, outline: 'none', resize: 'vertical',
                                        fontFamily: 'inherit', boxSizing: 'border-box',
                                    }}
                                />
                            </div>
                            <div style={{ marginBottom: 14 }}>
                                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Foto Menu</label>
                                <input type="file" accept="image/*" onChange={handleImageChange}
                                    style={{ fontSize: 13 }}
                                />
                                {imagePreview && (
                                    <img src={imagePreview} alt="Preview" style={{
                                        width: '100%', height: 120, objectFit: 'cover',
                                        borderRadius: 10, marginTop: 8, border: '1px solid #e5e7eb',
                                    }} />
                                )}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>
                                        Poin Dibutuhkan <span style={{ color: '#dc2626' }}>*</span>
                                    </label>
                                    <input type="number" min="1" value={formData.points_required} required
                                        onChange={e => setFormData(p => ({ ...p, points_required: e.target.value }))}
                                        style={{
                                            width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb',
                                            borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box',
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>
                                        Stok <span style={{ fontSize: 11, color: '#999' }}>(-1 = unlimited)</span>
                                    </label>
                                    <input type="number" min="-1" value={formData.stock}
                                        onChange={e => setFormData(p => ({ ...p, stock: e.target.value }))}
                                        style={{
                                            width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb',
                                            borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box',
                                        }}
                                    />
                                </div>
                            </div>
                            <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <input type="checkbox" checked={formData.is_active} id="is_active_cb"
                                    onChange={e => setFormData(p => ({ ...p, is_active: e.target.checked }))}
                                    style={{ width: 18, height: 18, accentColor: '#c0392b' }}
                                />
                                <label htmlFor="is_active_cb" style={{ fontSize: 13, color: '#444', cursor: 'pointer' }}>Menu aktif</label>
                            </div>

                            {formMessage && (
                                <div style={{
                                    padding: '8px 14px', borderRadius: 8, marginBottom: 12, fontSize: 13,
                                    background: formMessage.includes('berhasil') ? '#ecfdf5' : '#fef2f2',
                                    color: formMessage.includes('berhasil') ? '#059669' : '#dc2626',
                                }}>{formMessage}</div>
                            )}

                            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setShowForm(false)} style={{
                                    padding: '10px 20px', border: '1px solid #ddd', background: 'white',
                                    borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666',
                                }}>Batal</button>
                                <button type="submit" disabled={isSaving} style={{
                                    padding: '10px 20px', border: 'none',
                                    background: isSaving ? '#ccc' : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                    color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600,
                                    cursor: isSaving ? 'not-allowed' : 'pointer',
                                }}>
                                    {isSaving ? 'Menyimpan...' : editMenu ? 'Simpan Perubahan' : 'Tambah Menu'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {showDeleteConfirm && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 1000,
                }} onClick={() => setShowDeleteConfirm(null)}>
                    <div style={{
                        background: 'white', borderRadius: 16, padding: 28, width: 400,
                        maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', textAlign: 'center',
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{
                            width: 56, height: 56, borderRadius: '50%', background: '#fef2f2',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
                        }}><Trash2 size={24} color="#dc2626" /></div>
                        <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>Hapus Menu?</h3>
                        <p style={{ color: '#666', fontSize: 14, margin: '0 0 24px' }}>
                            Menu yang dihapus tidak bisa dikembalikan.
                        </p>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                            <button onClick={() => setShowDeleteConfirm(null)} style={{
                                padding: '10px 24px', border: '1px solid #ddd', background: 'white',
                                borderRadius: 10, fontSize: 13, cursor: 'pointer', color: '#666', fontWeight: 600,
                            }}>Batal</button>
                            <button onClick={() => handleDelete(showDeleteConfirm)} style={{
                                padding: '10px 24px', border: 'none',
                                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                            }}>Ya, Hapus</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default KelolaKopsis;
