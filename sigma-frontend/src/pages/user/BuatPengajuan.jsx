import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Send, Camera, X } from 'lucide-react';
import api from '../../services/api';

const BuatPengajuan = () => {
  const { user } = useOutletContext();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category_id: '',
    title: '',
    description: '',
    photo_description: '',
    is_anonymous: false
  });
  const [photos, setPhotos] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    if (photos.length + files.length > 3) {
      setError('Maksimal 3 foto yang dapat diunggah.');
      return;
    }

    const validFiles = [];
    const previews = [];

    for (let i = 0; i < files.length; i++) {
        if (files[i].size > 2 * 1024 * 1024) {
            setError(`Foto ${files[i].name} lebih dari 2MB.`);
            return;
        }
        validFiles.push(files[i]);
        previews.push(URL.createObjectURL(files[i]));
    }

    setPhotos(prev => [...prev, ...validFiles]);
    setPhotoPreviews(prev => [...prev, ...previews]);
  };

  const removePhoto = (indexToRemove) => {
    setPhotos(prev => prev.filter((_, index) => index !== indexToRemove));
    setPhotoPreviews(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const selectedCategory = categories.find(c => c.id.toString() === formData.category_id);
  const requiresPhoto = selectedCategory?.requires_photo;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (requiresPhoto && photos.length === 0) {
      setError('Minimal 1 bukti foto wajib untuk kategori ini.');
      return;
    }

    if (user?.status !== 'verified') {
      setError('Profil Anda belum diverifikasi. Anda tidak dapat membuat laporan.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append('category_id', formData.category_id);
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('is_anonymous', formData.is_anonymous ? '1' : '0');
      
      photos.forEach(photoFile => {
         data.append('photos[]', photoFile);
      });

      await api.post('/reports', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat mengirim laporan.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="user-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>Buat Pengaduan</h2>

      {user?.status !== 'verified' && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <p className="font-bold">Akses Ditolak</p>
          <p className="text-sm">Anda harus melengkapi profil dan menunggu verifikasi Admin sebelum dapat membuat pengajuan.</p>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-md mb-6 text-sm flex items-start gap-3">
        <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p><strong>Penting:</strong> Semua laporan harus berdasarkan fakta. Penyalahgunaan sistem ini dapat dikenai sanksi sesuai aturan sekolah.</p>
      </div>

      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handleSubmit} className={user?.status !== 'verified' ? 'opacity-50 pointer-events-none' : ''}>
        <div className="form-group">
          <label>Kategori :</label>
          <select
            className="form-select"
            required
            value={formData.category_id}
            onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
          >
            <option value="">-- Pilih Kategori --</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Judul Laporan : <span className="required">*</span></label>
          <input
            type="text"
            className="form-input"
            placeholder="Judul masalah..."
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Isi Laporan : <span className="required">*</span></label>
          <textarea
            className="form-textarea"
            placeholder="Penjelasan masalah....."
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Bukti Foto {requiresPhoto ? <span className="required">*</span> : ''} (Maks 3 Foto)</label>
          <div className="photo-upload-grid" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {photoPreviews.map((preview, idx) => (
              <div key={idx} className="photo-preview" style={{ width: '100px', height: '100px', position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
                <img src={preview} alt={`Upload ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button type="button" className="remove-btn" onClick={() => removePhoto(idx)} style={{ position:'absolute', top: 4, right: 4, background:'black', color:'white', border:'none', borderRadius:'50%', width:'20px', height:'20px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
                  <X size={12} />
                </button>
              </div>
            ))}
            {photos.length < 3 && (
              <label className="photo-upload-area" style={{ width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #ccc', borderRadius: '8px', cursor: 'pointer', background: '#f9f9f9', padding: '10px', textAlign: 'center' }}>
                <div className="upload-icon"><Camera size={24} color="#ccc" /></div>
                <p style={{ margin: 0, fontSize: '10px', color: '#888' }}>Tambah</p>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={handlePhotoChange}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Deskripsi Foto</label>
          <input
            type="text"
            className="form-input"
            placeholder="Lokasi kejadian atau lainnya"
            value={formData.photo_description}
            onChange={(e) => setFormData({ ...formData, photo_description: e.target.value })}
          />
        </div>

        <div className="anon-check">
          <input
            id="is_anonymous"
            type="checkbox"
            checked={formData.is_anonymous}
            onChange={(e) => setFormData({ ...formData, is_anonymous: e.target.checked })}
          />
          <label htmlFor="is_anonymous">Anonim ?</label>
        </div>

        <button type="submit" className="btn-submit" disabled={isSubmitting}>
          <Send size={16} />
          {isSubmitting ? 'Mengirim...' : 'Kirim'}
        </button>
      </form>
    </div>
  );
};

export default BuatPengajuan;
