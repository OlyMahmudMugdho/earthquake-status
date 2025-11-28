import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import 'leaflet.heat';
import type { Earthquake } from '../types/earthquake';
import {
  getMagnitudeColor,
  getMagnitudeLabel,
  formatTime,
  isRecent
} from '../utils/earthquakeUtils';
import { Layers, Flame, Clock, Maximize2, Crosshair } from 'lucide-react';

interface EarthquakeMapProps {
  earthquakes: Earthquake[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function EarthquakeMap({ earthquakes, selectedId, onSelect }: EarthquakeMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const clusterLayerRef = useRef<L.MarkerClusterGroup | null>(null);
  const heatmapLayerRef = useRef<L.HeatLayer | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  const [showClusters, setShowClusters] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      worldCopyJump: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    clusterLayerRef.current = L.markerClusterGroup({
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      iconCreateFunction: function (cluster) {
        const count = cluster.getChildCount();
        let size = 'small';
        if (count > 50) size = 'large';
        else if (count > 20) size = 'medium';

        return L.divIcon({
          html: '<div>' + count + '</div>',
          className: 'marker-cluster marker-cluster-' + size,
          iconSize: [40, 40]
        });
      }
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current || !clusterLayerRef.current) return;

    markersLayerRef.current.clearLayers();
    clusterLayerRef.current.clearLayers();
    markersRef.current = {};

    let displayEarthquakes = earthquakes;
    if (showRecentOnly) {
      displayEarthquakes = earthquakes.filter((eq) => isRecent(eq.properties.time));
    }

    displayEarthquakes.forEach((eq) => {
      const marker = createMarker(eq);
      if (showClusters && clusterLayerRef.current) {
        clusterLayerRef.current.addLayer(marker);
      } else if (markersLayerRef.current) {
        markersLayerRef.current.addLayer(marker);
      }
      markersRef.current[eq.id] = marker;
    });

    updateHeatmap(displayEarthquakes);
  }, [earthquakes, showClusters, showRecentOnly]);

  useEffect(() => {
    if (selectedId && markersRef.current[selectedId]) {
      const marker = markersRef.current[selectedId];
      const el = marker.getElement();
      if (el) {
        const markerEl = el.querySelector('.earthquake-marker');
        if (markerEl) {
          markerEl.classList.add('selected');
        }
      }
      marker.openPopup();
      if (mapRef.current) {
        const latLng = marker.getLatLng();
        mapRef.current.flyTo(latLng, 8, { duration: 1 });
      }
    }

    return () => {
      Object.values(markersRef.current).forEach((marker) => {
        const el = marker.getElement();
        if (el) {
          const markerEl = el.querySelector('.earthquake-marker');
          if (markerEl) {
            markerEl.classList.remove('selected');
          }
        }
      });
    };
  }, [selectedId]);

  const createMarker = (eq: Earthquake): L.Marker => {
    const { properties, geometry } = eq;
    const mag = properties.mag || 0;
    const colors = getMagnitudeColor(mag);
    const size = Math.max(12, Math.min(40, mag * 5));
    const recent = isRecent(properties.time);

    const markerHtml = `
      <div class="earthquake-marker ${recent ? 'recent-indicator' : ''}"
           style="width: ${size}px; height: ${size}px; background-color: ${colors.bg};">
      </div>
    `;

    const icon = L.divIcon({
      html: markerHtml,
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });

    const marker = L.marker([geometry.coordinates[1], geometry.coordinates[0]], { icon });

    const popupContent = `
      <div style="min-width: 200px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
          <div style="width: 40px; height: 40px; border-radius: 8px; background: ${colors.bg}; color: ${colors.text}; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px;">
            ${mag.toFixed(1)}
          </div>
          <div>
            <div style="font-weight: 600; color: var(--text-primary);">${getMagnitudeLabel(mag)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${formatTime(properties.time)}</div>
          </div>
        </div>
        <div style="font-size: 14px; font-weight: 500; margin-bottom: 8px; color: var(--text-primary);">
          ${properties.place || 'Unknown Location'}
        </div>
        <div style="font-size: 12px; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px;">
          <div><i class="fas fa-arrow-down" style="width: 16px;"></i> Depth: ${geometry.coordinates[2]?.toFixed(1) || 'N/A'} km</div>
          <div><i class="fas fa-map-marker-alt" style="width: 16px;"></i> ${geometry.coordinates[1].toFixed(4)}°, ${geometry.coordinates[0].toFixed(4)}°</div>
          ${properties.felt ? `<div><i class="fas fa-hand-paper" style="width: 16px;"></i> Felt ${properties.felt} times</div>` : ''}
          ${properties.tsunami ? `<div style="color: #2563eb;"><i class="fas fa-water" style="width: 16px;"></i> Tsunami Warning</div>` : ''}
        </div>
        <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border-color);">
          <a href="${properties.url}" target="_blank" style="color: var(--accent-blue); text-decoration: none; font-size: 12px;">
            <i class="fas fa-external-link-alt"></i> View Details on USGS
          </a>
        </div>
      </div>
    `;

    marker.bindPopup(popupContent, { maxWidth: 300 });
    marker.on('click', () => onSelect(eq.id));

    return marker;
  };

  const updateHeatmap = (displayEarthquakes: Earthquake[]) => {
    if (!mapRef.current) return;

    if (heatmapLayerRef.current) {
      mapRef.current.removeLayer(heatmapLayerRef.current);
      heatmapLayerRef.current = null;
    }

    if (showHeatmap) {
      const heatData = displayEarthquakes.map((eq) => {
        const coords = eq.geometry.coordinates;
        const mag = eq.properties.mag || 0;
        return [coords[1], coords[0], mag / 10] as [number, number, number];
      });

      heatmapLayerRef.current = L.heatLayer(heatData, {
        radius: 25,
        blur: 15,
        maxZoom: 10,
        gradient: {
          0.2: '#0d9488',
          0.4: '#65a30d',
          0.6: '#ca8a04',
          0.8: '#ea580c',
          1.0: '#dc2626'
        }
      }).addTo(mapRef.current);
    }
  };

  const toggleClusters = () => {
    if (!mapRef.current || !markersLayerRef.current || !clusterLayerRef.current) return;

    const newState = !showClusters;
    setShowClusters(newState);

    if (newState) {
      mapRef.current.removeLayer(markersLayerRef.current);
      mapRef.current.addLayer(clusterLayerRef.current);
    } else {
      mapRef.current.removeLayer(clusterLayerRef.current);
      mapRef.current.addLayer(markersLayerRef.current);
    }
  };

  const toggleHeatmap = () => {
    setShowHeatmap(!showHeatmap);
  };

  const toggleRecentOnly = () => {
    setShowRecentOnly(!showRecentOnly);
  };

  const fitMapToBounds = () => {
    if (!mapRef.current || earthquakes.length === 0) return;

    const bounds = L.latLngBounds(
      earthquakes.map((eq) => [eq.geometry.coordinates[1], eq.geometry.coordinates[0]])
    );
    mapRef.current.fitBounds(bounds, { padding: [50, 50] });
  };

  const locateUser = () => {
    if (!mapRef.current) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          mapRef.current!.setView([latitude, longitude], 6);

          L.marker([latitude, longitude], {
            icon: L.divIcon({
              html: '<div style="width: 20px; height: 20px; background: #2563eb; border: 3px solid white; border-radius: 50%; box-shadow: 0 2px 10px rgba(0,0,0,0.3);"></div>',
              className: '',
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            })
          })
            .addTo(mapRef.current!)
            .bindPopup('Your Location');
        },
        (error) => {
          alert('Unable to get your location: ' + error.message);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  useEffect(() => {
    if (mapRef.current) {
      updateHeatmap(showRecentOnly ? earthquakes.filter((eq) => isRecent(eq.properties.time)) : earthquakes);
    }
  }, [showHeatmap]);

  return (
    <div className="card rounded-xl border overflow-hidden relative">
      <div ref={mapContainerRef} id="map" style={{ height: '500px', width: '100%' }}></div>

      <div className="map-controls">
        <button
          className={`map-control-btn ${showClusters ? 'active' : ''}`}
          onClick={toggleClusters}
        >
          <Layers size={14} />
          Clusters
        </button>
        <button
          className={`map-control-btn ${showHeatmap ? 'active' : ''}`}
          onClick={toggleHeatmap}
        >
          <Flame size={14} />
          Heatmap
        </button>
        <button
          className={`map-control-btn ${showRecentOnly ? 'active' : ''}`}
          onClick={toggleRecentOnly}
        >
          <Clock size={14} />
          Recent (1h)
        </button>
        <button className="map-control-btn" onClick={fitMapToBounds}>
          <Maximize2 size={14} />
          Fit All
        </button>
        <button className="map-control-btn" onClick={locateUser}>
          <Crosshair size={14} />
          My Location
        </button>
      </div>

      <div className="absolute bottom-4 left-4 map-legend z-[1000]">
        <div className="font-semibold mb-2 text-primary">Magnitude</div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#0d9488' }}></span>
          <span className="text-muted">&lt; 3 (Micro/Minor)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#65a30d' }}></span>
          <span className="text-muted">3-4 (Minor)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#ca8a04' }}></span>
          <span className="text-muted">4-5 (Light)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#d97706' }}></span>
          <span className="text-muted">5-6 (Moderate)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#ea580c' }}></span>
          <span className="text-muted">6-7 (Strong)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#dc2626' }}></span>
          <span className="text-muted">7+ (Major)</span>
        </div>
      </div>
    </div>
  );
}
