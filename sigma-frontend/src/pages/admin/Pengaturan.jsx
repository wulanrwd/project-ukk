import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const Pengaturan = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get('/user');
                setName(res.data.name || '');
                setEmail(res.data.email || '');
                setIdentifier(res.data.identifier || '');
            } catch (error) {}
        };
        fetchUser();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        try {
            const res = await api.put('/admin/settings', { name, email, identifier, password });
            setMessage('Pengaturan berhasil diperbarui!');
            setPassword('');
        } catch (error) {
            setMessage('Gagal memperbarui pengaturan.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="admin-table-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '24px' }}>Pengaturan Profil</h2>
            {message && (
                <div className={`p-3 rounded mb-4 ${message.includes('Gagal') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {message}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold mb-1">Nama Lengkap</label>
                    <input 
                        type="text" 
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-red-400"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1">Username</label>
                    <input 
                        type="text" 
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-red-400"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1">Email</label>
                    <input 
                        type="email" 
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-red-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1">Kata Sandi Baru (Opsional)</label>
                    <input 
                        type="password" 
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="Kosongkan jika tidak ingin mengubah"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div className="pt-4">
                    <button 
                        type="submit" 
                        className="px-6 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition disabled:opacity-50"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                </div>
            </form>
        </section>
    );
};

export default Pengaturan;
