import { useCallback, useEffect, useState } from 'react';
import type { Earthquake, EarthquakeCollection, Filters, Stats } from '../types/earthquake';

export function useEarthquakes(filters: Filters) {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [filteredEarthquakes, setFilteredEarthquakes] = useState<Earthquake[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchEarthquakes = useCallback(async () => {
    setLoading(true);
    setError(null);

    const days = parseInt(filters.timeRange);
    const endTime = new Date().toISOString();
    const startTime = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    let url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime}&endtime=${endTime}&orderby=${filters.sortOrder}&limit=500`;

    if (filters.minMagnitude) {
      url += `&minmagnitude=${filters.minMagnitude}`;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');

      const data: EarthquakeCollection = await response.json();
      setEarthquakes(data.features || []);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch earthquake data');
    } finally {
      setLoading(false);
    }
  }, [filters.timeRange, filters.sortOrder, filters.minMagnitude]);

  useEffect(() => {
    fetchEarthquakes();
  }, [fetchEarthquakes]);

  useEffect(() => {
    const filtered = earthquakes.filter((eq) => {
      const place = (eq.properties.place || '').toLowerCase();
      return place.includes(filters.searchTerm.toLowerCase());
    });
    setFilteredEarthquakes(filtered);
  }, [earthquakes, filters.searchTerm]);

  const stats: Stats = {
    totalEvents: earthquakes.length,
    maxMagnitude: earthquakes.length
      ? Math.max(...earthquakes.map((eq) => eq.properties.mag || 0))
      : 0,
    avgMagnitude: earthquakes.length
      ? earthquakes.reduce((sum, eq) => sum + (eq.properties.mag || 0), 0) / earthquakes.length
      : 0,
    significantCount: earthquakes.filter((eq) => (eq.properties.mag || 0) >= 4.5).length
  };

  return {
    earthquakes,
    filteredEarthquakes,
    loading,
    error,
    lastUpdated,
    stats,
    refetch: fetchEarthquakes
  };
}
