// SURAKSHA SETU - Testing Control Panel Component
import React from 'react';
import { Sliders, ShieldCheck, AlertTriangle, ShieldAlert, Play, Pause, RefreshCw } from 'lucide-react';
import { DemoControlPanelProps } from '../types';

export const DemoControlPanel: React.FC<DemoControlPanelProps> = ({
  safetyStatus,
  setSafetyStatus,
  setPresetLocation,
  triggerMockSOSError,
  setTriggerMockSOSError,
  resetAll,
  simulatedGpsActive,
  setSimulatedGpsActive
}) => {
  return (
    <div
      id="testing-control-panel-card"
      className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-md overflow-hidden p-4 sm:p-5 space-y-4"
    >
      {/* Dev Panel Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-slate-800 text-slate-300 font-bold border border-slate-700">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded tracking-wide">
                TESTING CONTROLS
              </span>
              <span className="text-xs text-slate-400">Location & Safety Simulation</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-200 mt-0.5">
              Simulate Tourist Location & Emergency Scenarios
            </h3>
          </div>
        </div>

        <button
          onClick={resetAll}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset System State</span>
        </button>
      </div>

      {/* Row 1: Quick Location & Geo-Fence Presets */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
          Preset Location Simulation:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <button
            onClick={() => setPresetLocation('safe')}
            className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border transition-all font-semibold cursor-pointer ${
              safetyStatus === 'SAFE'
                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/30'
                : 'bg-slate-800/80 hover:bg-slate-750 border-slate-700 text-slate-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Mall Road (Safe Zone)</span>
          </button>

          <button
            onClick={() => setPresetLocation('caution')}
            className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border transition-all font-semibold cursor-pointer ${
              safetyStatus === 'CAUTION'
                ? 'bg-amber-950/80 border-amber-500 text-amber-200 ring-1 ring-amber-500/30'
                : 'bg-slate-800/80 hover:bg-slate-750 border-slate-700 text-slate-300'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Solang Trail (Caution)</span>
          </button>

          <button
            onClick={() => setPresetLocation('unsafe')}
            className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border transition-all font-semibold cursor-pointer ${
              safetyStatus === 'UNSAFE'
                ? 'bg-red-950/80 border-red-500 text-red-200 ring-1 ring-red-500/30'
                : 'bg-slate-800/80 hover:bg-slate-750 border-slate-700 text-slate-300'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>Beas River (Restricted Zone)</span>
          </button>
        </div>
      </div>

      {/* Row 2: GPS Simulation & SOS Failure Mode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-800 text-xs">
        {/* GPS Motion Toggle */}
        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-200 block">Simulate Walking Movement</span>
            <span className="text-[11px] text-slate-400">Moves tourist marker towards geofence</span>
          </div>

          <button
            onClick={() => setSimulatedGpsActive(!simulatedGpsActive)}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              simulatedGpsActive
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {simulatedGpsActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{simulatedGpsActive ? 'Moving...' : 'Start Motion'}</span>
          </button>
        </div>

        {/* SOS Error Test Mode */}
        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-200 block">Simulate SOS Transmission Error</span>
            <span className="text-[11px] text-slate-400">Test network timeout and retry flow</span>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={triggerMockSOSError}
              onChange={(e) => setTriggerMockSOSError(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
          </label>
        </div>
      </div>
    </div>
  );
};
