'use client'

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Polyline, Marker, Popup, Tooltip as LeafletTooltip, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Checkbox } from './ui/checkbox';

// Fix for default marker icon in React-Leaflet
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface Layer {
  id: string;
  label: string;
  enabled: boolean;
}

interface SpatialAggregationMapProps {
  activeTab: string;
  onAreaClick?: (areaId: string) => void;
  selectedArea?: string | null;
}

// Service area data with polygon coordinates
const serviceAreas = [
  {
    id: 'A',
    name: 'A配水池エリア',
    demand: 2875,
    population2025: 15000,
    population2050: 11500,
    households2025: 6500,
    households2050: 5800,
    distribution: 3194,
    color: '#3B82F6',
    center: [35.65, 139.70] as [number, number],
    facility: [35.652, 139.698] as [number, number],
    polygon: [
      [35.66, 139.68],
      [35.66, 139.72],
      [35.64, 139.72],
      [35.64, 139.68],
    ] as [number, number][],
  },
  {
    id: 'B',
    name: 'B配水池エリア',
    demand: 3420,
    population2025: 18200,
    population2050: 13680,
    households2025: 7800,
    households2050: 6890,
    distribution: 3800,
    color: '#10B981',
    center: [35.67, 139.73] as [number, number],
    facility: [35.672, 139.728] as [number, number],
    polygon: [
      [35.68, 139.72],
      [35.68, 139.74],
      [35.66, 139.74],
      [35.66, 139.72],
    ] as [number, number][],
  },
  {
    id: 'C',
    name: 'C配水池エリア',
    demand: 2150,
    population2025: 12300,
    population2050: 8600,
    households2025: 5200,
    households2050: 4320,
    distribution: 2389,
    color: '#F59E0B',
    center: [35.67, 139.76] as [number, number],
    facility: [35.672, 139.758] as [number, number],
    polygon: [
      [35.68, 139.75],
      [35.68, 139.77],
      [35.66, 139.77],
      [35.66, 139.75],
    ] as [number, number][],
  },
  {
    id: 'D',
    name: 'D配水池エリア',
    demand: 1980,
    population2025: 10800,
    population2050: 7920,
    households2025: 4650,
    households2050: 3980,
    distribution: 2200,
    color: '#8B5CF6',
    center: [35.63, 139.70] as [number, number],
    facility: [35.632, 139.698] as [number, number],
    polygon: [
      [35.64, 139.69],
      [35.64, 139.71],
      [35.62, 139.71],
      [35.62, 139.69],
    ] as [number, number][],
  },
  {
    id: 'E',
    name: 'E配水池エリア',
    demand: 2680,
    population2025: 14500,
    population2050: 10720,
    households2025: 6100,
    households2050: 5380,
    distribution: 2978,
    color: '#EC4899',
    center: [35.63, 139.73] as [number, number],
    facility: [35.632, 139.728] as [number, number],
    polygon: [
      [35.64, 139.72],
      [35.64, 139.74],
      [35.62, 139.74],
      [35.62, 139.72],
    ] as [number, number][],
  },
  {
    id: 'F',
    name: 'F配水池エリア',
    demand: 1890,
    population2025: 11200,
    population2050: 7560,
    households2025: 4780,
    households2050: 3790,
    distribution: 2100,
    color: '#06B6D4',
    center: [35.63, 139.76] as [number, number],
    facility: [35.632, 139.758] as [number, number],
    polygon: [
      [35.64, 139.75],
      [35.64, 139.77],
      [35.62, 139.77],
      [35.62, 139.75],
    ] as [number, number][],
  },
  {
    id: 'G',
    name: 'G配水池エリア',
    demand: 2240,
    population2025: 13400,
    population2050: 8960,
    households2025: 5680,
    households2050: 4490,
    distribution: 2489,
    color: '#EF4444',
    center: [35.61, 139.71] as [number, number],
    facility: [35.612, 139.708] as [number, number],
    polygon: [
      [35.62, 139.70],
      [35.62, 139.72],
      [35.60, 139.72],
      [35.60, 139.70],
    ] as [number, number][],
  },
  {
    id: 'H',
    name: 'H配水池エリア',
    demand: 1585,
    population2025: 9100,
    population2050: 6340,
    households2025: 3870,
    households2050: 3180,
    distribution: 1761,
    color: '#14B8A6',
    center: [35.61, 139.74] as [number, number],
    facility: [35.612, 139.738] as [number, number],
    polygon: [
      [35.62, 139.73],
      [35.62, 139.75],
      [35.60, 139.75],
      [35.60, 139.73],
    ] as [number, number][],
  },
];

// Main pipeline data
const mainPipelines = [
  {
    id: 'M-001',
    diameter: 500,
    color: '#2563EB',
    coordinates: [
      [35.66, 139.70],
      [35.66, 139.76],
    ] as [number, number][],
  },
  {
    id: 'M-002',
    diameter: 400,
    color: '#10B981',
    coordinates: [
      [35.66, 139.76],
      [35.60, 139.76],
    ] as [number, number][],
  },
  {
    id: 'M-003',
    diameter: 400,
    color: '#F59E0B',
    coordinates: [
      [35.60, 139.76],
      [35.60, 139.70],
    ] as [number, number][],
  },
  {
    id: 'M-004',
    diameter: 300,
    color: '#8B5CF6',
    coordinates: [
      [35.60, 139.70],
      [35.66, 139.70],
    ] as [number, number][],
  },
  {
    id: 'M-005',
    diameter: 300,
    color: '#EC4899',
    coordinates: [
      [35.63, 139.70],
      [35.63, 139.76],
    ] as [number, number][],
  },
];

// Branch pipeline data
const branchPipelines = [
  {
    id: 'B-001',
    isLowUtilization: false,
    coordinates: [
      [35.655, 139.705],
      [35.655, 139.715],
    ] as [number, number][],
  },
  {
    id: 'B-002',
    isLowUtilization: true,
    coordinates: [
      [35.645, 139.705],
      [35.645, 139.715],
    ] as [number, number][],
  },
  {
    id: 'B-003',
    isLowUtilization: false,
    coordinates: [
      [35.665, 139.725],
      [35.665, 139.735],
    ] as [number, number][],
  },
  {
    id: 'B-004',
    isLowUtilization: true,
    coordinates: [
      [35.655, 139.725],
      [35.655, 139.735],
    ] as [number, number][],
  },
  {
    id: 'B-005',
    isLowUtilization: false,
    coordinates: [
      [35.625, 139.715],
      [35.625, 139.725],
    ] as [number, number][],
  },
  {
    id: 'B-006',
    isLowUtilization: true,
    coordinates: [
      [35.615, 139.715],
      [35.615, 139.725],
    ] as [number, number][],
  },
];

// Building locations (for visualization)
const buildingLocations = [
  { id: 1, position: [35.655, 139.695] as [number, number], population: 120 },
  { id: 2, position: [35.658, 139.702] as [number, number], population: 85 },
  { id: 3, position: [35.652, 139.708] as [number, number], population: 95 },
  { id: 4, position: [35.648, 139.715] as [number, number], population: 110 },
  { id: 5, position: [35.668, 139.725] as [number, number], population: 140 },
  { id: 6, position: [35.672, 139.732] as [number, number], population: 75 },
  { id: 7, position: [35.665, 139.738] as [number, number], population: 105 },
  { id: 8, position: [35.670, 139.752] as [number, number], population: 130 },
  { id: 9, position: [35.665, 139.762] as [number, number], population: 88 },
  { id: 10, position: [35.658, 139.768] as [number, number], population: 92 },
  { id: 11, position: [35.635, 139.695] as [number, number], population: 68 },
  { id: 12, position: [35.628, 139.702] as [number, number], population: 115 },
  { id: 13, position: [35.632, 139.708] as [number, number], population: 78 },
  { id: 14, position: [35.625, 139.732] as [number, number], population: 125 },
  { id: 15, position: [35.628, 139.745] as [number, number], population: 102 },
  { id: 16, position: [35.635, 139.752] as [number, number], population: 95 },
  { id: 17, position: [35.632, 139.765] as [number, number], population: 88 },
  { id: 18, position: [35.615, 139.705] as [number, number], population: 72 },
  { id: 19, position: [35.612, 139.718] as [number, number], population: 108 },
  { id: 20, position: [35.608, 139.735] as [number, number], population: 82 },
];

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export function SpatialAggregationMap({
  activeTab,
  onAreaClick,
  selectedArea,
}: SpatialAggregationMapProps) {
  const [layers, setLayers] = useState<Layer[]>([
    { id: 'boundaries', label: '配水区域境界', enabled: true },
    { id: 'buildings', label: '建物位置', enabled: false },
    { id: 'facilities', label: '配水池', enabled: true },
    { id: 'heatmap', label: '人口密度ヒートマップ', enabled: false },
  ]);

  const toggleLayer = (layerId: string) => {
    setLayers((prev) =>
      prev.map((layer) =>
        layer.id === layerId ? { ...layer, enabled: !layer.enabled } : layer
      )
    );
  };

  const center: [number, number] = [35.64, 139.725];
  const zoom = 13;

  return (
    <div className="bg-white rounded-lg border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-sm text-gray-900 mb-3">地図表示</h3>

        {/* Layer Controls */}
        <div className="space-y-2">
          <div className="text-xs text-gray-600 mb-2">表示レイヤー</div>
          {layers.map((layer) => (
            <div key={layer.id} className="flex items-center space-x-2">
              <Checkbox
                
                checked={layer.enabled}
                onChange={() => toggleLayer(layer.id)}
              />
              <label
                htmlFor={layer.id}
                className="text-sm text-gray-700 cursor-pointer"
              >
                {layer.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0">
          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '100%', width: '100%', zIndex: 0 }}
            zoomControl={true}
            scrollWheelZoom={true}
          >
            <MapUpdater center={center} zoom={zoom} />
          
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Service Area Tab - Polygons and Facilities */}
          {activeTab === 'service-area' && (
            <>
              {/* Service Area Polygons */}
              {layers.find((l) => l.id === 'boundaries')?.enabled &&
                serviceAreas.map((area) => (
                  <Polygon
                    key={area.id}
                    positions={area.polygon}
                    pathOptions={{
                      color: area.color,
                      fillColor: area.color,
                      fillOpacity: selectedArea === area.id ? 0.5 : 0.3,
                      weight: selectedArea === area.id ? 3 : 2,
                    }}
                    eventHandlers={{
                      click: () => onAreaClick?.(area.id),
                    }}
                  >
                    <LeafletTooltip permanent direction="center" className="custom-tooltip">
                      <div style={{ 
                        backgroundColor: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        border: `2px solid ${area.color}`,
                        textAlign: 'center',
                        fontSize: '11px',
                        fontWeight: 'bold',
                        color: area.color,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}>
                        <div>{area.name}</div>
                        <div style={{ fontSize: '13px', marginTop: '2px' }}>
                          {area.demand.toLocaleString()}
                        </div>
                        <div style={{ fontSize: '9px', fontWeight: 'normal' }}>㎥/日</div>
                      </div>
                    </LeafletTooltip>
                    <Popup>
                      <div className="text-xs">
                        <div className="text-gray-900 mb-2">{area.name}</div>
                        <div className="space-y-1 text-gray-700">
                          <div className="flex justify-between gap-3">
                            <span>人口(2050):</span>
                            <span>{area.population2050.toLocaleString()}人</span>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span>世帯数(2050):</span>
                            <span>{area.households2050.toLocaleString()}世帯</span>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span>需要量:</span>
                            <span>{area.demand.toLocaleString()} ㎥/日</span>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span>配水量:</span>
                            <span>{area.distribution.toLocaleString()} ㎥/日</span>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Polygon>
                ))}

              {/* Facility Markers */}
              {layers.find((l) => l.id === 'facilities')?.enabled &&
                serviceAreas.map((area) => (
                  <Marker key={`facility-${area.id}`} position={area.facility} icon={icon}>
                    <Popup>
                      <div className="text-xs">
                        <div className="text-gray-900">{area.name}</div>
                        <div className="text-gray-600">配水池</div>
                      </div>
                    </Popup>
                  </Marker>
                ))}

              {/* Building Locations */}
              {layers.find((l) => l.id === 'buildings')?.enabled &&
                buildingLocations.map((building) => (
                  <Circle
                    key={`building-${building.id}`}
                    center={building.position}
                    radius={20}
                    pathOptions={{
                      color: '#6B7280',
                      fillColor: '#9CA3AF',
                      fillOpacity: 0.6,
                      weight: 1,
                    }}
                  >
                    <Popup>
                      <div className="text-xs">
                        <div className="text-gray-900">建物 #{building.id}</div>
                        <div className="text-gray-700">人口: {building.population}人</div>
                      </div>
                    </Popup>
                  </Circle>
                ))}

              {/* Population Density Heatmap */}
              {layers.find((l) => l.id === 'heatmap')?.enabled &&
                buildingLocations.map((building) => (
                  <Circle
                    key={`heatmap-${building.id}`}
                    center={building.position}
                    radius={building.population * 2}
                    pathOptions={{
                      color: 'transparent',
                      fillColor: building.population > 100 ? '#EF4444' : building.population > 80 ? '#F59E0B' : '#FDE047',
                      fillOpacity: 0.3,
                      weight: 0,
                    }}
                  />
                ))}
            </>
          )}

          {/* Main Facility Tab - Pipelines */}
          {activeTab === 'main-facility' && (
            <>
              {mainPipelines.map((pipeline) => (
                <Polyline
                  key={pipeline.id}
                  positions={pipeline.coordinates}
                  pathOptions={{
                    color: pipeline.color,
                    weight: pipeline.diameter / 50,
                    opacity: 0.8,
                  }}
                >
                  <LeafletTooltip>
                    <div style={{ fontSize: '10px' }}>
                      <div>{pipeline.id}</div>
                      <div>φ{pipeline.diameter}mm</div>
                    </div>
                  </LeafletTooltip>
                  <Popup>
                    <div className="text-xs">
                      <div className="text-gray-900 mb-1">{pipeline.id}</div>
                      <div className="text-gray-700">管径: φ{pipeline.diameter}mm</div>
                      <div className="text-gray-700">種別: 主要設備</div>
                    </div>
                  </Popup>
                </Polyline>
              ))}
            </>
          )}

          {/* Branch Facility Tab - Branch Pipelines */}
          {activeTab === 'branch-facility' && (
            <>
              {branchPipelines.map((pipeline) => (
                <Polyline
                  key={pipeline.id}
                  positions={pipeline.coordinates}
                  pathOptions={{
                    color: pipeline.isLowUtilization ? '#EF4444' : '#10B981',
                    weight: 3,
                    opacity: 0.8,
                    dashArray: pipeline.isLowUtilization ? '5, 5' : undefined,
                  }}
                >
                  <LeafletTooltip>
                    <div style={{ fontSize: '10px' }}>
                      <div>{pipeline.id}</div>
                      <div style={{ color: pipeline.isLowUtilization ? '#EF4444' : '#10B981' }}>
                        {pipeline.isLowUtilization ? '低利用' : '通常利用'}
                      </div>
                    </div>
                  </LeafletTooltip>
                  <Popup>
                    <div className="text-xs">
                      <div className="text-gray-900 mb-1">{pipeline.id}</div>
                      <div
                        className={
                          pipeline.isLowUtilization ? 'text-red-600' : 'text-green-600'
                        }
                      >
                        {pipeline.isLowUtilization ? '低利用（統廃合候補）' : '通常利用'}
                      </div>
                      <div className="text-gray-700 mt-1">種別: 末端設備</div>
                    </div>
                  </Popup>
                </Polyline>
              ))}
            </>
          )}
          </MapContainer>
        </div>

        {/* Legend for Main Facility */}
        {activeTab === 'main-facility' && (
          <div className="absolute top-4 left-4 bg-white rounded shadow-lg p-3 text-xs z-[1000]">
            <div className="text-gray-900 mb-2">凡例</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-2 bg-blue-600"></div>
                <span className="text-gray-700">大口径（φ400mm以上）</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-1.5 bg-green-600"></div>
                <span className="text-gray-700">中口径（φ200-400mm）</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-1 bg-orange-600"></div>
                <span className="text-gray-700">小口径（φ200mm未満）</span>
              </div>
            </div>
          </div>
        )}

        {/* Legend for Branch Facility */}
        {activeTab === 'branch-facility' && (
          <div className="absolute top-4 left-4 bg-white rounded shadow-lg p-3 text-xs z-[1000]">
            <div className="text-gray-900 mb-2">末端設備利用状況</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-green-600"></div>
                <span className="text-gray-700">通常利用</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="24" height="2" className="flex-shrink-0">
                  <line
                    x1="0"
                    y1="1"
                    x2="24"
                    y2="1"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                </svg>
                <span className="text-gray-700">低利用（統廃合候補）</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
