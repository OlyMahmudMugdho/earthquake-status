import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { Filters } from './components/Filters';
import { EarthquakeMap } from './components/EarthquakeMap';
import { EarthquakeList } from './components/EarthquakeList';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { useEarthquakes } from './hooks/useEarthquakes';
import type { ViewMode, Filters as FiltersType } from './types/earthquake';
import './styles.css';

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FiltersType>({
    searchTerm: '',
    minMagnitude: '',
    timeRange: '7',
    sortOrder: 'time'
  });

  const { filteredEarthquakes, loading, error, lastUpdated, stats, refetch } =
    useEarthquakes(filters);

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [refetch]);

  useEffect(() => {
    document.title = 'Earthquake Dashboard';
  }, []);

  const handleViewChange = (view: ViewMode) => {
    setViewMode(view);
  };

  const handleSelectEarthquake = (id: string) => {
    setSelectedId(id);
    if (viewMode === 'list') {
      setViewMode('split');
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          viewMode={viewMode}
          onViewChange={handleViewChange}
        />

        <StatsCards stats={stats} />

        <Filters
          filters={filters}
          onFilterChange={setFilters}
          onRefresh={refetch}
          isRefreshing={loading}
        />

        {loading && <LoadingState />}

        {error && !loading && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            {viewMode === 'map' && (
              <div className="mb-8">
                <EarthquakeMap
                  earthquakes={filteredEarthquakes}
                  selectedId={selectedId}
                  onSelect={handleSelectEarthquake}
                />
              </div>
            )}

            {viewMode === 'list' && (
              <EarthquakeList
                earthquakes={filteredEarthquakes}
                selectedId={selectedId}
                onSelect={handleSelectEarthquake}
                totalCount={filteredEarthquakes.length}
                viewMode={viewMode}
              />
            )}

            {viewMode === 'split' && (
              <div className="split-view mb-8">
                <EarthquakeMap
                  earthquakes={filteredEarthquakes}
                  selectedId={selectedId}
                  onSelect={handleSelectEarthquake}
                />
                <EarthquakeList
                  earthquakes={filteredEarthquakes}
                  selectedId={selectedId}
                  onSelect={handleSelectEarthquake}
                  totalCount={filteredEarthquakes.length}
                  viewMode={viewMode}
                />
              </div>
            )}
          </>
        )}

        <Footer lastUpdated={lastUpdated} />
      </div>
    </div>
  );
}

export default App;
