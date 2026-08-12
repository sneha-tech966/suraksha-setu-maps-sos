// SURAKSHA SETU - MapControls Component
import React from 'react';
import { LocateFixed, Eye, EyeOff, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { MapControlsProps } from '../types';

export const MapControls: React.FC<MapControlsProps> = ({
  onRecenter,
  onToggleZones,
  showZones,
  onToggleMapStyle,
  currentStyle = 'roadmap',
  zoomIn,
  zoomOut
}) => {
  return (
    <div
      id="map-controls-toolbar"
      className="flex flex-col gap-1.5 bg-white/95 backdrop-blur-xs p-1.5 rounded-xl border border-slate-200/90 shadow-md text-slate-700 z-20"
    >
      {/* Recenter Button */}
      <button
        id="btn-recenter-map"
        onClick={onRecenter}
        className="p-2 rounded-lg hover:bg-slate-100 text-slate-700 hover:text-blue-600 transition-colors flex items-center justify-center"
        title="Recenter on Tourist Location"
        aria-label="Recenter on Tourist Location"
      >
        <LocateFixed className="w-5 h-5 text-blue-600" />
      </button>

      <div className="w-full h-px bg-slate-200" />

      {/* Toggle Unsafe Zones Overlay */}
      <button
        id="btn-toggle-unsafe-zones"
        onClick={onToggleZones}
        className={`p-2 rounded-lg transition-colors flex items-center justify-center ${
          showZones
            ? 'bg-red-50 text-red-600 hover:bg-red-100'
            : 'hover:bg-slate-100 text-slate-500'
        }`}
        title={showZones ? "Hide Unsafe Zones" : "Show Unsafe Zones"}
        aria-label={showZones ? "Hide Unsafe Zones" : "Show Unsafe Zones"}
      >
        {showZones ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
      </button>

      {/* Toggle Map Style */}
      {onToggleMapStyle && (
        <button
          id="btn-toggle-map-style"
          onClick={onToggleMapStyle}
          className={`p-2 rounded-lg transition-colors flex items-center justify-center ${
            currentStyle === 'satellite'
              ? 'bg-slate-800 text-white'
              : 'hover:bg-slate-100 text-slate-700'
          }`}
          title={`Switch Map View (Current: ${currentStyle})`}
          aria-label={`Switch Map View (Current: ${currentStyle})`}
        >
          <Layers className="w-5 h-5" />
        </button>
      )}

      {(zoomIn || zoomOut) && <div className="w-full h-px bg-slate-200" />}

      {/* Zoom Controls */}
      {zoomIn && (
        <button
          id="btn-zoom-in"
          onClick={zoomIn}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors flex items-center justify-center"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
      )}

      {zoomOut && (
        <button
          id="btn-zoom-out"
          onClick={zoomOut}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors flex items-center justify-center"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
