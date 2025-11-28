import { Moon, Sun, Map, List, Columns } from 'lucide-react';
import type { ViewMode } from '../types/earthquake';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  viewMode: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function Header({ isDarkMode, onToggleTheme, viewMode, onViewChange }: HeaderProps) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <i className="fas fa-globe-americas text-4xl" style={{ color: 'var(--accent-blue)' }}></i>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full pulse-dot"></span>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-primary">Earthquake Dashboard</h1>
          <p className="text-muted text-sm">Real-time seismic activity monitor</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-color)' }}>
          <button
            className={`view-toggle-btn px-4 py-2 flex items-center gap-2 ${viewMode === 'map' ? 'active' : ''}`}
            onClick={() => onViewChange('map')}
          >
            <Map size={18} />
            <span className="hidden sm:inline">Map</span>
          </button>
          <button
            className={`view-toggle-btn px-4 py-2 flex items-center gap-2 ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => onViewChange('list')}
          >
            <List size={18} />
            <span className="hidden sm:inline">List</span>
          </button>
          <button
            className={`view-toggle-btn px-4 py-2 flex items-center gap-2 ${viewMode === 'split' ? 'active' : ''}`}
            onClick={() => onViewChange('split')}
          >
            <Columns size={18} />
            <span className="hidden sm:inline">Split</span>
          </button>
        </div>

        <button
          onClick={onToggleTheme}
          className="theme-toggle p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center"
        >
          {isDarkMode ? (
            <Sun className="text-xl text-yellow-400" size={24} />
          ) : (
            <Moon className="text-xl" style={{ color: 'var(--text-secondary)' }} size={24} />
          )}
        </button>
      </div>
    </header>
  );
}
