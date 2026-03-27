import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import api from '../services/api';

const ReportForm = ({ categories, onSuccess }) => {
  const [formData, setFormData] = useState({
    category_id: '',
    description: '',
    is_anonymous: false
  });
  const [photo, setPhoto] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const selectedCategory = categories.find(c => c.id.toString() === formData.category_id);
  const requiresPhoto = selectedCategory?.requires_photo;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (requiresPhoto && !photo) {
      setError('Photo evidence is required for this category.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append('category_id', formData.category_id);
      data.append('description', formData.description);
      data.append('is_anonymous', formData.is_anonymous ? '1' : '0');
      if (photo) {
        data.append('photo', photo);
      }

      await api.post('/reports', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong while submitting the report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
        <select
          required
          className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 border p-3 outline-none transition"
          value={formData.category_id}
          onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
        >
          <option value="">Select a category</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name} {cat.requires_photo ? '(Requires Photo)' : ''}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          required
          rows="4"
          className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 border p-3 outline-none transition resize-none"
          placeholder="Detailed description of the issue..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        ></textarea>
      </div>

      <ImageUploader 
        onImageChange={setPhoto} 
        error={requiresPhoto && !photo && error ? 'Photo is missing' : ''} 
      />

      <div className="flex items-center mt-4">
        <input
          id="is_anonymous"
          type="checkbox"
          className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
          checked={formData.is_anonymous}
          onChange={(e) => setFormData({ ...formData, is_anonymous: e.target.checked })}
        />
        <label htmlFor="is_anonymous" className="ml-3 block text-sm text-gray-900 cursor-pointer">
          Submit Anonymously
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Report'}
      </button>
    </form>
  );
};

export default ReportForm;
