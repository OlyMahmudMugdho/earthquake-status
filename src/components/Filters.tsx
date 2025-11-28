import { Search, SortAsc, Clock, BarChart3, RefreshCw } from 'lucide-react';
import type { Filters as FiltersType } from '../types/earthquake';

interface FiltersProps {
  filters: FiltersType;
  onFilterChange: (filters: FiltersType) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function Filters({ filters, onFilterChange, onRefresh, isRefreshing }: FiltersProps) {
  return (
    <div className="card rounded-xl p-6 border mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-secondary mb-2">
            <Search size={14} className="inline mr-1" /> Search Location
          </label>
          <input
            type="text"
            placeholder="Search by location..."
            value={filters.searchTerm}
            onChange={(e) => onFilterChange({ ...filters, searchTerm: e.target.value })}
            className="input-field w-full px-4 py-2.5 rounded-lg border focus:outline-none"
          />
        </div>

        <div className="w-full lg:w-40">
          <label className="block text-sm font-medium text-secondary mb-2">
            <BarChart3 size={14} className="inline mr-1" /> Min Magnitude
          </label>
          <select
            value={filters.minMagnitude}
            onChange={(e) => onFilterChange({ ...filters, minMagnitude: e.target.value })}
            className="input-field w-full px-4 py-2.5 rounded-lg border focus:outline-none"
          >
            <option value="">All</option>
            <option value="1">1.0+</option>
            <option value="2">2.0+</option>
            <option value="3">3.0+</option>
            <option value="4">4.0+</option>
            <option value="5">5.0+</option>
            <option value="6">6.0+</option>
            <option value="7">7.0+</option>
          </select>
        </div>

        <div className="w-full lg:w-48">
          <label className="block text-sm font-medium text-secondary mb-2">
            <Clock size={14} className="inline mr-1" /> Time Range
          </label>
          <select
            value={filters.timeRange}
            onChange={(e) => onFilterChange({ ...filters, timeRange: e.target.value })}
            className="input-field w-full px-4 py-2.5 rounded-lg border focus:outline-none"
          >
            <option value="1">Past 24 Hours</option>
            <option value="7">Past 7 Days</option>
            <option value="30">Past 30 Days</option>
          </select>
        </div>

        <div className="w-full lg:w-48">
          <label className="block text-sm font-medium text-secondary mb-2">
            <SortAsc size={14} className="inline mr-1" /> Sort By
          </label>
          <select
            value={filters.sortOrder}
            onChange={(e) => onFilterChange({ ...filters, sortOrder: e.target.value })}
            className="input-field w-full px-4 py-2.5 rounded-lg border focus:outline-none"
          >
            <option value="time">Latest First</option>
            <option value="time-asc">Oldest First</option>
            <option value="magnitude">Highest Magnitude</option>
            <option value="magnitude-asc">Lowest Magnitude</option>
          </select>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="w-full lg:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={18} className={isRefreshing ? 'loading-spinner' : ''} />
          Refresh
        </button>
      </div>
    </div>
  );
}
