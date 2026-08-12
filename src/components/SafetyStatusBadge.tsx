// SURAKSHA SETU - SafetyStatusBadge Component
import React from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert, MapPin, Battery, Signal } from 'lucide-react';
import { SafetyStatusBadgeProps } from '../types';

export const SafetyStatusBadge: React.FC<SafetyStatusBadgeProps> = ({
  status,
  locationName,
  nearZoneName,
  compact = false
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'SAFE':
        return {
          title: 'SAFE ZONE',
          subtitle: 'You are currently in a designated safe tourist area.',
          bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
          badgeBg: 'bg-emerald-600 text-white',
          icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 shrink-0" />,
          accentBar: 'bg-emerald-500'
        };
      case 'CAUTION':
        return {
          title: 'CAUTION ZONE',
          subtitle: nearZoneName ? `Approaching boundary of ${nearZoneName}` : 'Approaching a restricted or hazardous zone boundary.',
          bg: 'bg-amber-50 border-amber-200 text-amber-950',
          badgeBg: 'bg-amber-600 text-white',
          icon: <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 shrink-0 animate-bounce-short" />,
          accentBar: 'bg-amber-500'
        };
      case 'UNSAFE':
        return {
          title: 'UNSAFE / HIGH RISK ZONE',
          subtitle: nearZoneName ? `WARNING: You are inside ${nearZoneName}!` : 'WARNING: You have entered a restricted high-risk area!',
          bg: 'bg-red-50 border-red-300 text-red-950 shadow-sm',
          badgeBg: 'bg-red-600 text-white animate-pulse',
          icon: <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 shrink-0 animate-pulse" />,
          accentBar: 'bg-red-600'
        };
    }
  };

  const config = getStatusConfig();

  if (compact) {
    return (
      <div id="safety-status-badge-compact" className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${config.bg}`}>
        {config.icon}
        <div className="flex flex-col">
          <span className="text-xs font-bold tracking-wider">{config.title}</span>
          <span className="text-[11px] opacity-85 truncate max-w-[200px]">{locationName}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      id="safety-status-badge-container"
      className={`relative overflow-hidden rounded-xl border p-3.5 sm:p-4 transition-all duration-300 ${config.bg}`}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${config.accentBar}`} />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-white/80 shadow-xs border border-slate-200/60 mt-0.5">
            {config.icon}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2.5 py-0.5 text-xs font-bold rounded-md uppercase tracking-wider ${config.badgeBg}`}>
                {config.title}
              </span>
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                <Signal className="w-3.5 h-3.5 text-emerald-600" /> GPS Active
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-800 mt-1">
              {config.subtitle}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="font-medium truncate max-w-xs sm:max-w-md">{locationName}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-600 bg-white/70 px-3 py-2 rounded-lg border border-slate-200/60 self-start sm:self-auto shrink-0">
          <div className="flex items-center gap-1">
            <Battery className="w-4 h-4 text-slate-700" />
            <span className="font-medium">88%</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-medium text-slate-700">Live Geo-Fence</span>
          </div>
        </div>
      </div>
    </div>
  );
};
