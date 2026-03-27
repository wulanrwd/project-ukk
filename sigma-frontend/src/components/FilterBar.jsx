import React from 'react';

const FilterBar = ({ categories, currentFilter, onFilterChange }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
      <div className="flex-1">
        <label htmlFor="category-filter" className="sr-only">Filter by Category</label>
        <select
          id="category-filter"
          className="w-full sm:w-64 border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 border p-2 text-sm"
          value={currentFilter.category}
          onChange={(e) => onFilterChange({ ...currentFilter, category: e.target.value })}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="status-filter" className="sr-only">Filter by Status</label>
        <select
          id="status-filter"
          className="w-full sm:w-64 border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 border p-2 text-sm"
          value={currentFilter.status}
          onChange={(e) => onFilterChange({ ...currentFilter, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      
      <button 
        onClick={() => onFilterChange({ category: '', status: '' })}
        className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterBar;
