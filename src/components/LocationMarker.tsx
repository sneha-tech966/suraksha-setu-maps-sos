// SURAKSHA SETU - LocationMarker Component
import React from 'react';
import { TouristLocation } from '../types';
import { User, Radio } from 'lucide-react';

interface LocationMarkerProps {
  location: TouristLocation;
  isDragging?: boolean;
}

export const LocationMarker: React.FC<LocationMarkerProps> = ({
  location,
  isDragging = false
}) => {
  const getMarkerColor = () => {
    switch (location.safetyStatus) {
      case 'SAFE':
        return 'bg-emerald-600 border-white text-white shadow-emerald-500/50';
      case 'CAUTION':
        return 'bg-amber-500 border-white text-white shadow-amber-500/50';
      case 'UNSAFE':
        return 'bg-red-600 border-white text-white shadow-red-500/50';
    }
  };

  return (
    <div
      id="tourist-location-marker-wrapper"
      className="relative flex flex-col items-center justify-center group pointer-events-auto cursor-pointer"
      title={`Tourist Location: ${location.name} (${location.locationName})`}
    >
      {/* Outer Pulse Rings */}
      <div className={`absolute w-12 h-12 rounded-full opacity-40 animate-ping ${
        location.safetyStatus === 'UNSAFE' ? 'bg-red-500' : location.safetyStatus === 'CAUTION' ? 'bg-amber-400' : 'bg-emerald-400'
      }`} />
      
      <div className={`absolute w-16 h-16 rounded-full border-2 border-dashed ${
        location.safetyStatus === 'UNSAFE' ? 'border-red-500/60 animate-spin-slow' : 'border-blue-500/40'
      }`} />

      {/* Main Marker Pin */}
      <div className={`relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 shadow-lg flex items-center justify-center transition-transform duration-200 ${
        isDragging ? 'scale-110 ring-4 ring-blue-400' : 'hover:scale-105'
      } ${getMarkerColor()}`}>
        <User className="w-5 h-5 stroke-[2.5]" />
      </div>

      {/* Pin Pointer Base */}
      <div className={`w-2.5 h-2.5 rotate-45 -mt-1.5 shadow-xs ${
        location.safetyStatus === 'UNSAFE' ? 'bg-red-600' : location.safetyStatus === 'CAUTION' ? 'bg-amber-500' : 'bg-emerald-600'
      }`} />

      {/* Floating Badge Label */}
      <div className="mt-1 bg-slate-900/95 text-white px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shadow-md flex items-center gap-1.5 border border-slate-700">
        <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
        <span>YOU ARE HERE</span>
      </div>
    </div>
  );
};
