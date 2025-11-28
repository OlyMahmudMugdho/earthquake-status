import { List, ArrowUp, TrendingUp, AlertTriangle } from 'lucide-react';
import type { Stats } from '../types/earthquake';

interface StatsCardsProps {
  stats: Stats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="stats-card card rounded-xl p-5 border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted text-sm">Total Events</p>
            <p className="text-2xl font-bold text-primary">
              {stats.totalEvents > 0 ? stats.totalEvents : '-'}
            </p>
          </div>
          <div className="w-12 h-12 stat-icon-blue rounded-full flex items-center justify-center">
            <List size={24} />
          </div>
        </div>
      </div>

      <div className="stats-card card rounded-xl p-5 border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted text-sm">Max Magnitude</p>
            <p className="text-2xl font-bold stat-value-red">
              {stats.maxMagnitude > 0 ? stats.maxMagnitude.toFixed(1) : '-'}
            </p>
          </div>
          <div className="w-12 h-12 stat-icon-red rounded-full flex items-center justify-center">
            <ArrowUp size={24} />
          </div>
        </div>
      </div>

      <div className="stats-card card rounded-xl p-5 border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted text-sm">Avg Magnitude</p>
            <p className="text-2xl font-bold stat-value-orange">
              {stats.avgMagnitude > 0 ? stats.avgMagnitude.toFixed(1) : '-'}
            </p>
          </div>
          <div className="w-12 h-12 stat-icon-orange rounded-full flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
        </div>
      </div>

      <div className="stats-card card rounded-xl p-5 border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted text-sm">Significant (4.5+)</p>
            <p className="text-2xl font-bold stat-value-purple">
              {stats.significantCount > 0 ? stats.significantCount : '-'}
            </p>
          </div>
          <div className="w-12 h-12 stat-icon-purple rounded-full flex items-center justify-center">
            <AlertTriangle size={24} />
          </div>
        </div>
      </div>
    </div>
  );
}
