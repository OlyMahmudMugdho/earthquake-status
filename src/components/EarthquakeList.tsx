import { Search } from 'lucide-react';
import type { Earthquake } from '../types/earthquake';
import { EarthquakeCard } from './EarthquakeCard';

interface EarthquakeListProps {
  earthquakes: Earthquake[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  totalCount: number;
  viewMode: string;
}

export function EarthquakeList({
  earthquakes,
  selectedId,
  onSelect,
  totalCount,
  viewMode
}: EarthquakeListProps) {
  if (earthquakes.length === 0) {
    return (
      <div className="card rounded-xl p-12 text-center border">
        <Search size={48} className="mx-auto text-light mb-4" />
        <p className="text-muted font-medium">No earthquakes found matching your criteria</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-primary">
          <i className="fas fa-list mr-2"></i>
          Recent Earthquakes
        </h2>
        <span className="text-muted text-sm">
          Showing {earthquakes.length} of {totalCount} events
        </span>
      </div>
      <div
        className={`grid gap-4 scrollbar-thin ${viewMode === 'split' ? 'list-container' : ''}`}
      >
        {earthquakes.map((eq) => (
          <EarthquakeCard
            key={eq.id}
            earthquake={eq}
            isSelected={selectedId === eq.id}
            onClick={() => onSelect(eq.id)}
          />
        ))}
      </div>
    </div>
  );
}
