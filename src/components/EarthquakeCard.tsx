import { Clock, ArrowDown, MapPin, Hand, Waves, AlertCircle, Zap, ExternalLink } from 'lucide-react';
import type { Earthquake } from '../types/earthquake';
import {
  getMagnitudeColor,
  getMagnitudeLabel,
  getMagnitudeLabelColor,
  formatTime,
  formatFullDate,
  isRecent,
  getAlertColor
} from '../utils/earthquakeUtils';

interface EarthquakeCardProps {
  earthquake: Earthquake;
  isSelected: boolean;
  onClick: () => void;
}

export function EarthquakeCard({ earthquake, isSelected, onClick }: EarthquakeCardProps) {
  const { properties, geometry, id } = earthquake;
  const mag = properties.mag || 0;
  const colors = getMagnitudeColor(mag);
  const label = getMagnitudeLabel(mag);
  const labelColor = getMagnitudeLabelColor(mag);
  const depth = geometry.coordinates[2] ? geometry.coordinates[2].toFixed(1) : 'N/A';
  const recent = isRecent(properties.time);

  return (
    <div
      className={`earthquake-card card rounded-xl p-5 border cursor-pointer hover:shadow-xl loaded ${
        isSelected ? 'selected' : ''
      }`}
      onClick={onClick}
      data-id={id}
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-shrink-0 flex sm:flex-col items-center gap-2 sm:gap-1">
          <div
            className={`magnitude-badge w-16 h-16 rounded-xl flex flex-col items-center justify-center ${
              recent ? 'recent-indicator' : ''
            }`}
            style={{
              backgroundColor: colors.bg,
              color: colors.text,
              boxShadow: `0 0 0 4px ${colors.ring}`
            }}
          >
            <span className="text-2xl font-bold">{mag.toFixed(1)}</span>
          </div>
          <span className="text-xs font-medium" style={{ color: labelColor }}>
            {label}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-primary truncate">
            {properties.place || 'Unknown Location'}
          </h3>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-1" title={formatFullDate(properties.time)}>
              <Clock size={14} />
              <span>{formatTime(properties.time)}</span>
            </span>
            <span className="flex items-center gap-1">
              <ArrowDown size={14} />
              {depth} km deep
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {geometry.coordinates[1].toFixed(3)}°, {geometry.coordinates[0].toFixed(3)}°
            </span>
            {properties.felt && (
              <span className="flex items-center gap-1">
                <Hand size={14} />
                Felt {properties.felt} times
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {properties.tsunami === 1 && (
              <div
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full"
                style={{ backgroundColor: 'var(--accent-blue-light)', color: 'var(--accent-blue)' }}
              >
                <Waves size={12} />
                Tsunami Warning
              </div>
            )}

            {properties.alert && (
              <div
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full"
                style={getAlertColor(properties.alert)}
              >
                <AlertCircle size={12} />
                PAGER Alert: {properties.alert.charAt(0).toUpperCase() + properties.alert.slice(1)}
              </div>
            )}

            {recent && (
              <div
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full"
                style={{ backgroundColor: 'var(--accent-green-light)', color: 'var(--accent-green)' }}
              >
                <Zap size={12} />
                Recent Event
              </div>
            )}
          </div>
        </div>

        <div className="flex sm:flex-col items-center gap-2 text-light">
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(properties.url, '_blank');
            }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="View on USGS"
          >
            <ExternalLink size={18} />
          </button>
          <button
            onClick={onClick}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Show on Map"
          >
            <MapPin size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
