import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import ImageCarousel from '../components/ImageCarousel';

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

              {(report.photo_paths?.length > 0 || report.photo_path) && (
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500 mb-2">Bukti Foto</dt>
                  <dd className="mt-1">
                    <ImageCarousel paths={report.photo_paths?.length > 0 ? report.photo_paths : report.photo_path} />
                  </dd>
                </div>
              )}

              <div className="sm:col-span-2 pt-6 border-t border-gray-100">
                <h4 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                  Tanggapan Admin
                </h4>
                
                {report.comments && report.comments.length > 0 ? (
                  <div className="space-y-4">
                    {report.comments.map((comment, idx) => (
                      <div key={idx} className="bg-blue-50 p-4 rounded-xl border border-blue-100 relative">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
                            {comment.user?.name ? comment.user.name.charAt(0) : 'A'}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">{comment.user?.name || 'Admin'}</p>
                            <p className="text-xs text-gray-500">{new Date(comment.created_at).toLocaleString('id-ID')}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-800 ml-10 leading-relaxed bg-white p-3 rounded-lg border border-blue-50">
                          {comment.body}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-sm text-gray-500 font-medium">Belum ada tanggapan</p>
                  </div>
                )}
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailPage;
