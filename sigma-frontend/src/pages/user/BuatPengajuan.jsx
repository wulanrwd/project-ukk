import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Camera, X } from 'lucide-react';
import api from '../../services/api';

const BuatPengajuan = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category_id: '',
    title: '',
    description: '',
    photo_description: '',
    is_anonymous: false
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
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
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('Ukuran file maksimal 2MB');
        return;
      }
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
  };

  const selectedCategory = categories.find(c => c.id.toString() === formData.category_id);
  const requiresPhoto = selectedCategory?.requires_photo;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (requiresPhoto && !photo) {
      setError('Bukti foto wajib untuk kategori ini.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append('category_id', formData.category_id);
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('is_anonymous', formData.is_anonymous ? '1' : '0');
      if (photo) {
        data.append('photo', photo);
      }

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

      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handleSubmit}>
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
          <label>Bukti Foto</label>
          {!photoPreview ? (
            <label className="photo-upload-area">
              <div className="upload-icon"><Camera size={32} color="#ccc" /></div>
              <p>Klik atau seret foto di sini</p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={handlePhotoChange}
                style={{ display: 'none' }}
              />
            </label>
          ) : (
            <div className="photo-preview">
              <img src={photoPreview} alt="Preview" />
              <button type="button" className="remove-btn" onClick={removePhoto}>
                <X size={14} />
              </button>
            </div>
          )}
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
