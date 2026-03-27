import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const ReportCard = ({ report, isAdmin }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-2 py-1 rounded">
            {report.category?.name || 'Category'}
          </span>
          <StatusBadge status={report.status} />
        </div>
        
        <p className="text-gray-800 text-sm mb-4 line-clamp-3">
          {report.description}
        </p>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>{new Date(report.created_at).toLocaleDateString()}</span>
          </div>
          
          <Link 
            to={isAdmin ? `/admin/reports/${report.id}` : `/reports/${report.id}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;
