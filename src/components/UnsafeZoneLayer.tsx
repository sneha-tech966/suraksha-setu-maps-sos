// SURAKSHA SETU - UnsafeZoneLayer Component
import React from 'react';
import { UnsafeZoneLayerProps, UnsafeZone } from '../types';
import { ShieldAlert, AlertTriangle, Info } from 'lucide-react';

export const UnsafeZoneLayer: React.FC<UnsafeZoneLayerProps> = ({
  zones,
  selectedZoneId,
  onSelectZone
}) => {
  const getSeverityStyle = (zone: UnsafeZone) => {
    switch (zone.severity) {
      case 'CRITICAL':
        return {
          fill: 'bg-red-500/20 border-red-600 text-red-900',
          badge: 'bg-red-600 text-white',
          border: 'border-red-500',
          dot: 'bg-red-600'
        };
      case 'HIGH':
        return {
          fill: 'bg-amber-500/20 border-amber-600 text-amber-900',
          badge: 'bg-amber-600 text-white',
          border: 'border-amber-500',
          dot: 'bg-amber-500'
        };
      case 'MODERATE':
        return {
          fill: 'bg-yellow-500/15 border-yellow-500 text-yellow-900',
          badge: 'bg-yellow-600 text-white',
          border: 'border-yellow-500',
          dot: 'bg-yellow-500'
        };
    }
  };

  return (
    <div id="unsafe-zones-layer-list" className="space-y-2">
      {zones.map((zone) => {
        const style = getSeverityStyle(zone);
        const isSelected = selectedZoneId === zone.id;

        return (
          <div
            key={zone.id}
            id={`zone-card-${zone.id}`}
            onClick={() => onSelectZone && onSelectZone(zone.id)}
            className={`p-3 rounded-lg border transition-all cursor-pointer ${
              isSelected
                ? 'ring-2 ring-blue-500 bg-white shadow-md border-blue-400'
                : 'bg-white/90 hover:bg-white border-slate-200 hover:border-slate-300 shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                <span className="text-xs font-mono text-slate-500">{zone.code}</span>
                <span className={`px-1.5 py-0.5 text-[10px] font-bold uppercase rounded ${style.badge}`}>
                  {zone.severity} RISK
                </span>
              </div>
              <span className="text-xs text-slate-500 font-medium">{zone.radiusMeters}m Radius</span>
            </div>

            <h4 className="text-sm font-bold text-slate-900 mt-1 flex items-center justify-between">
              <span>{zone.name}</span>
              {zone.severity === 'CRITICAL' ? (
                <ShieldAlert className="w-4 h-4 text-red-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              )}
            </h4>

            <p className="text-xs text-slate-600 line-clamp-2 mt-1">
              {zone.description}
            </p>

            <div className="mt-2 pt-2 border-t border-slate-150 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Info className="w-3 h-3 text-slate-400" />
                <span>Geofence Boundary Active</span>
              </span>
              <span className="font-semibold text-blue-600 hover:underline">
                View Details
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
