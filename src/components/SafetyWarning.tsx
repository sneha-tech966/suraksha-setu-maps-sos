// SURAKSHA SETU - SafetyWarning Component (Geo-Fence Warning Modal / Banner)
import React from 'react';
import { AlertOctagon, AlertTriangle, MapPin, Navigation, X, ShieldAlert, ArrowRight } from 'lucide-react';
import { SafetyWarningProps } from '../types';

export const SafetyWarning: React.FC<SafetyWarningProps> = ({
  status,
  zone,
  onDismiss,
  onFocusOnMap
}) => {
  if (status === 'SAFE' || !zone) {
    return null;
  }

  const isUnsafe = status === 'UNSAFE';

  return (
    <div
      id="safety-warning-banner"
      className={`relative overflow-hidden rounded-xl border-2 p-4 sm:p-5 shadow-lg transition-all duration-300 ${
        isUnsafe
          ? 'bg-red-50 border-red-500 text-red-950 shadow-red-100'
          : 'bg-amber-50 border-amber-500 text-amber-950 shadow-amber-100'
      }`}
    >
      {/* Top Warning Ribbon */}
      <div className="flex items-center justify-between gap-2 border-b pb-3 mb-3 border-slate-200/80">
        <div className="flex items-center gap-2">
          {isUnsafe ? (
            <div className="p-1.5 rounded-md bg-red-600 text-white animate-bounce-short">
              <AlertOctagon className="w-5 h-5" />
            </div>
          ) : (
            <div className="p-1.5 rounded-md bg-amber-500 text-white">
              <AlertTriangle className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                isUnsafe ? 'bg-red-600 text-white' : 'bg-amber-600 text-white'
              }`}>
                {isUnsafe ? 'CRITICAL GEO-FENCE ALERT' : 'CAUTION BOUNDARY ALERT'}
              </span>
              <span className="text-xs text-slate-500 font-mono">CODE: {zone.code}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
              {isUnsafe ? `Unsafe Zone Entered: ${zone.name}` : `Approaching Hazardous Zone: ${zone.name}`}
            </h3>
          </div>
        </div>

        <button
          id="btn-dismiss-safety-warning"
          onClick={onDismiss}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors"
          title="Dismiss Warning"
          aria-label="Dismiss Warning"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Description & Action */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <div className="md:col-span-2 space-y-2">
          <p className="text-slate-800 font-medium">
            {zone.description}
          </p>
          <div className="flex items-start gap-2 bg-white/80 p-2.5 rounded-lg border border-slate-200/70">
            <ShieldAlert className={`w-4 h-4 mt-0.5 shrink-0 ${isUnsafe ? 'text-red-600' : 'text-amber-600'}`} />
            <div>
              <span className="text-xs font-bold text-slate-700 uppercase">Recommended Safety Action:</span>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">
                {zone.recommendedAction}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col justify-end gap-2 shrink-0 pt-1">
          <button
            id="btn-focus-unsafe-zone-map"
            onClick={onFocusOnMap}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-xs ${
              isUnsafe
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-amber-600 hover:bg-amber-700 text-white'
            }`}
          >
            <Navigation className="w-4 h-4" />
            <span>Locate Zone on Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            id="btn-acknowledge-warning"
            onClick={onDismiss}
            className="w-full px-4 py-2 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 text-center"
          >
            Acknowledge & Keep Monitoring
          </button>
        </div>
      </div>
    </div>
  );
};
