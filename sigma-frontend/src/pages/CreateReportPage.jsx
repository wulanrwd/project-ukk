import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ReportForm from '../components/ReportForm';
import api from '../services/api';

const CreateReportPage = () => {
  const [categories, setCategories] = useState([]);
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
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link to="/dashboard" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition">
            &larr; Back to Dashboard
          </Link>
          <div className="mt-4 flex items-center justify-between">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Submit a Complaint</h1>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Provide details about the issue you encountered.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <ReportForm categories={categories} onSuccess={handleSuccess} />
        )}
      </div>
    </div>
  );
};

export default CreateReportPage;
