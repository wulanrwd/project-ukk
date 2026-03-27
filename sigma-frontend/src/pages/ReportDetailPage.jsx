import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';

const ReportDetailPage = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const userRole = localStorage.getItem('user_role');
  const isAdmin = ['tatib', 'bk', 'osis', 'sarpras'].includes(userRole);

  useEffect(() => {
    fetchReportDetails();
  }, [id]);

  const fetchReportDetails = async () => {
    try {
      const response = await api.get(`/reports/${id}`);
      setReport(response.data);
    } catch (err) {
      setError('Could not load report details. You might not have permission.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-4">
        <p className="text-red-600 text-lg mb-4">{error || 'Report not found'}</p>
        <Link to={isAdmin ? "/admin" : "/dashboard"} className="text-blue-600 hover:underline">
          &larr; Back home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to={isAdmin ? "/admin" : "/dashboard"} className="text-sm font-medium text-blue-600 hover:text-blue-800 transition">
            &larr; Back to {isAdmin ? 'Admin Dashboard' : 'Dashboard'}
          </Link>
        </div>

        <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Complaint Reference #{report.id}
            </h3>
            <StatusBadge status={report.status} />
          </div>
          
          <div className="px-6 py-5">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Category</dt>
                <dd className="mt-1 text-sm text-gray-900 font-semibold">{report.category?.name}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Handled By</dt>
                <dd className="mt-1 text-sm text-gray-900">{report.category?.handled_by}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Submitted On</dt>
                <dd className="mt-1 text-sm text-gray-900">{new Date(report.created_at).toLocaleString()}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Reporter</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {report.is_anonymous ? 'Anonymous' : (report.user?.name || `User ID: ${report.user_id}`)}
                </dd>
              </div>
              
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-gray-500 mb-2">Description</dt>
                <dd className="mt-1 text-sm text-gray-900 bg-gray-50 p-4 rounded-lg border border-gray-100 whitespace-pre-wrap">
                  {report.description}
                </dd>
              </div>

              {report.photo_path && (
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 mb-2">Evidence Photo</dt>
                  <dd className="mt-1">
                    <img 
                      src={`http://localhost:8000/storage/${report.photo_path}`} 
                      alt="Evidence" 
                      className="rounded-lg shadow-sm border border-gray-200 max-h-96 object-contain bg-gray-50"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Found'; }}
                    />
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailPage;
