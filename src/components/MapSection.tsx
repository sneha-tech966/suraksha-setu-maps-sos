// SURAKSHA SETU - MapSection Component
import React, { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { MapSectionProps, LatLng } from '../types';
import { MapControls } from './MapControls';
import { LocationMarker } from './LocationMarker';
import { MapPin, Navigation, ShieldAlert, AlertTriangle, ShieldCheck, Info, Compass } from 'lucide-react';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY.length > 5 && API_KEY !== 'YOUR_API_KEY';

export const MapSection: React.FC<MapSectionProps> = ({
  location,
  unsafeZones,
  safetyStatus,
  onLocationChange,
  selectedZoneId,
  onSelectZone,
  showUnsafeZones = true
}) => {
  const [zoom, setZoom] = useState<number>(14);
  const [mapStyle, setMapStyle] = useState<'roadmap' | 'satellite'>('roadmap');
  const [useFallbackMap, setUseFallbackMap] = useState<boolean>(!hasValidKey);

  // Fallback Interactive Map State
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Recenter handler
  const handleRecenter = () => {
    setZoom(14);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 1, 19));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 1, 10));

  // Handle fallback map canvas click/drag to move tourist position
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current || !onLocationChange) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert pixel offset from center to LatLng (approx scale: 1px ~ 0.00015 deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const scale = 0.00012 * (15 / zoom);
    const deltaLat = (centerY - y) * scale;
    const deltaLng = (x - centerX) * scale;

    const newLat = location.coordinates.lat + deltaLat;
    const newLng = location.coordinates.lng + deltaLng;

    onLocationChange({ lat: Number(newLat.toFixed(4)), lng: Number(newLng.toFixed(4)) });
  };

  // Compute nearest zone distance in meters
  const calculateDistanceMeters = (pos: LatLng, target: LatLng): number => {
    const R = 6371000; // Radius of Earth in meters
    const dLat = (target.lat - pos.lat) * (Math.PI / 180);
    const dLng = (target.lng - pos.lng) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(pos.lat * (Math.PI / 180)) *
        Math.cos(target.lat * (Math.PI / 180)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  const nearestZoneInfo = unsafeZones.map((z) => {
    const dist = calculateDistanceMeters(location.coordinates, z.center);
    return { ...z, distanceMeters: dist, isInside: dist <= z.radiusMeters };
  }).sort((a, b) => a.distanceMeters - b.distanceMeters)[0];

  return (
    <div
      id="map-section-container"
      className="relative w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-lg bg-slate-900"
    >
      {/* Top Map Header Ribbon */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-white shadow-md">
        <Compass className="w-4 h-4 text-blue-400" />
        <span className="text-xs font-bold tracking-wide">SURAKSHA SETU SAFETY MAP</span>
      </div>

      {/* Map Controls Toolbar Overlay */}
      <div className="absolute top-3 right-3 z-20">
        <MapControls
          onRecenter={handleRecenter}
          onToggleZones={() => onSelectZone && onSelectZone(showUnsafeZones ? null : 'all')}
          showZones={showUnsafeZones}
          onToggleMapStyle={() => setMapStyle((prev) => (prev === 'roadmap' ? 'satellite' : 'roadmap'))}
          currentStyle={mapStyle}
          zoomIn={handleZoomIn}
          zoomOut={handleZoomOut}
        />
      </div>

      {/* Main Map Rendering Area */}
      <div className="w-full h-[420px] sm:h-[480px] md:h-[520px] relative">
        {hasValidKey && !useFallbackMap ? (
          <APIProvider apiKey={API_KEY} version="weekly">
            <Map
              defaultCenter={location.coordinates}
              center={location.coordinates}
              defaultZoom={zoom}
              zoom={zoom}
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              {/* Tourist Location Marker */}
              <AdvancedMarker position={location.coordinates} title="Tourist Location">
                <LocationMarker location={location} />
              </AdvancedMarker>

              {/* Unsafe Zone Markers */}
              {showUnsafeZones &&
                unsafeZones.map((zone) => (
                  <AdvancedMarker
                    key={zone.id}
                    position={zone.center}
                    onClick={() => onSelectZone && onSelectZone(zone.id)}
                    title={zone.name}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`p-2 rounded-full border-2 shadow-lg ${
                          zone.severity === 'CRITICAL'
                            ? 'bg-red-600 border-white text-white animate-pulse'
                            : 'bg-amber-500 border-white text-white'
                        }`}
                      >
                        {zone.severity === 'CRITICAL' ? (
                          <ShieldAlert className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </div>
                      <span className="mt-1 bg-slate-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm border border-slate-700">
                        {zone.name}
                      </span>
                    </div>
                  </AdvancedMarker>
                ))}
            </Map>
          </APIProvider>
        ) : (
          /* FALLBACK INTERACTIVE VECTOR TERRAIN MAP PRESENTATION */
          <div
            ref={canvasRef}
            onClick={handleCanvasClick}
            className={`w-full h-full relative overflow-hidden select-none cursor-crosshair transition-colors duration-500 ${
              mapStyle === 'satellite' ? 'bg-[#18232c]' : 'bg-[#1e293b]'
            }`}
          >
            {/* Vector Map Grid Lines */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(circle, #38bdf8 1px, transparent 1px), linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
                backgroundSize: '24px 24px, 48px 48px, 48px 48px'
              }}
            />

            {/* River Vector Overlay (Beas River Representation) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path
                d="M 50 0 C 150 120, 250 180, 400 240 C 550 300, 700 360, 900 520"
                fill="none"
                stroke="#0284c7"
                strokeWidth="18"
                strokeLinecap="round"
              />
              <path
                d="M 50 0 C 150 120, 250 180, 400 240 C 550 300, 700 360, 900 520"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="6"
                strokeDasharray="8 8"
                className="animate-pulse"
              />
            </svg>

            {/* Unsafe Zone Overlay Circles on Canvas */}
            {showUnsafeZones &&
              unsafeZones.map((zone, idx) => {
                // Determine screen offsets based on mock geographic positions relative to tourist
                const dLat = zone.center.lat - location.coordinates.lat;
                const dLng = zone.center.lng - location.coordinates.lng;

                // Scale factor for screen positioning
                const offsetX = dLng * 8000;
                const offsetY = -dLat * 8000;

                const isSelected = selectedZoneId === zone.id;

                return (
                  <div
                    key={zone.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectZone && onSelectZone(zone.id);
                    }}
                    style={{
                      left: `calc(50% + ${offsetX}px)`,
                      top: `calc(50% + ${offsetY}px)`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    className={`absolute rounded-full border-2 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      zone.severity === 'CRITICAL'
                        ? 'bg-red-500/20 border-red-500 shadow-red-500/30'
                        : zone.severity === 'HIGH'
                        ? 'bg-amber-500/20 border-amber-500 shadow-amber-500/30'
                        : 'bg-yellow-500/15 border-yellow-500'
                    } ${isSelected ? 'ring-4 ring-blue-400 scale-105' : 'hover:scale-102'}`}
                  >
                    {/* Size scaling based on zone radius */}
                    <div
                      style={{
                        width: `${Math.max(120, zone.radiusMeters * 0.35)}px`,
                        height: `${Math.max(120, zone.radiusMeters * 0.35)}px`
                      }}
                      className="relative flex flex-col items-center justify-center p-2 text-center"
                    >
                      {/* Pulse ring for Critical zone */}
                      {zone.severity === 'CRITICAL' && (
                        <div className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-40" />
                      )}

                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-white ${
                          zone.severity === 'CRITICAL' ? 'bg-red-600' : 'bg-amber-600'
                        }`}
                      >
                        {zone.code}
                      </span>
                      <span className="text-white text-xs font-bold drop-shadow-md mt-1 truncate max-w-[120px]">
                        {zone.name}
                      </span>
                      <span className="text-slate-300 text-[10px] font-mono">
                        {zone.radiusMeters}m Zone
                      </span>
                    </div>
                  </div>
                );
              })}

            {/* Tourist Centered Marker in Fallback Map */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <LocationMarker location={location} isDragging={isDragging} />
            </div>

            {/* Click to reposition hint overlay */}
            <div className="absolute bottom-3 left-3 z-10 bg-slate-900/90 text-slate-300 text-[11px] px-3 py-1.5 rounded-lg border border-slate-700/80 backdrop-blur-xs flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Click anywhere on map to reposition tourist location for testing</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Info Bar: Lat / Lng, Nearest Zone Distance & Safety Radar */}
      <div className="bg-slate-950 text-white p-3 sm:p-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <MapPin className="w-4 h-4 text-red-400 shrink-0" />
          <div>
            <span className="font-mono text-slate-100 font-bold">
              {location.coordinates.lat}° N, {location.coordinates.lng}° E
            </span>
            <span className="text-slate-400 ml-2">({location.locationName})</span>
          </div>
        </div>

        {nearestZoneInfo && (
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 self-start sm:self-auto">
            <span className="text-slate-400">Nearest Risk Zone:</span>
            <span className="font-semibold text-slate-200">{nearestZoneInfo.name}</span>
            <span
              className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                nearestZoneInfo.isInside
                  ? 'bg-red-950 text-red-300 border border-red-800'
                  : nearestZoneInfo.distanceMeters < 300
                  ? 'bg-amber-950 text-amber-300 border border-amber-800'
                  : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              }`}
            >
              {nearestZoneInfo.isInside ? 'INSIDE ZONE' : `${nearestZoneInfo.distanceMeters}m away`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
