// SURAKSHA SETU - Header Component
import React from 'react';
import { Shield, Radio, Signal, MapPin, AlertOctagon } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header id="suraksha-setu-header" className="bg-[#0B192C] text-white border-b-4 border-[#FF6B00] shadow-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-slate-950 shadow-lg shadow-orange-500/20 font-black">
            <Shield className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-white font-serif">
                SURAKSHA SETU
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium mt-0.5">
              Tourist Safety & Emergency Assistance
            </p>
          </div>
        </div>

        {/* Live System Badges */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs self-start md:self-auto flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 px-2.5 py-1.5 rounded-lg text-slate-200">
            <Signal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold">GPS Active</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 px-2.5 py-1.5 rounded-lg text-slate-200">
            <Radio className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="font-semibold">Geo-Fence Active</span>
          </div>

          <div className="flex items-center gap-1.5 bg-red-950/60 border border-red-800/80 px-2.5 py-1.5 rounded-lg text-red-200">
            <AlertOctagon className="w-3.5 h-3.5 text-red-400" />
            <span className="font-semibold">SOS Ready</span>
          </div>
        </div>
      </div>
    </header>
  );
};
