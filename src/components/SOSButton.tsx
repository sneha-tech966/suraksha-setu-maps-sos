// SURAKSHA SETU - SOSButton Component
import React from 'react';
import { AlertOctagon, PhoneCall, Radio, Loader2 } from 'lucide-react';
import { SOSButtonProps } from '../types';

export const SOSButton: React.FC<SOSButtonProps> = ({
  sosState,
  onSOSClick,
  disabled = false,
  compact = false
}) => {
  const isSending = sosState === 'SENDING';
  const isSuccess = sosState === 'SUCCESS';

  if (compact) {
    return (
      <button
        id="btn-sos-compact"
        onClick={onSOSClick}
        disabled={disabled || isSending}
        className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-white transition-all shadow-md active:scale-95 disabled:opacity-50 ${
          isSuccess
            ? 'bg-emerald-600 hover:bg-emerald-700'
            : 'bg-red-600 hover:bg-red-700 ring-2 ring-red-300'
        }`}
      >
        {isSending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <AlertOctagon className="w-4 h-4" />
        )}
        <span>{isSuccess ? 'SOS ACTIVE' : 'EMERGENCY SOS'}</span>
      </button>
    );
  }

  return (
    <div id="sos-button-container" className="flex flex-col items-center justify-center">
      <button
        id="btn-sos-main-trigger"
        onClick={onSOSClick}
        disabled={disabled || isSending}
        aria-label="Trigger Emergency SOS Alert"
        className={`relative group flex flex-col items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full font-extrabold transition-all duration-300 shadow-xl cursor-pointer active:scale-95 disabled:cursor-not-allowed ${
          isSuccess
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-8 ring-emerald-200 shadow-emerald-200'
            : 'bg-gradient-to-b from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white ring-8 ring-red-200/80 hover:ring-red-300 shadow-red-200/90'
        }`}
      >
        {/* Radar Wave Pulse Background */}
        {!isSending && !isSuccess && (
          <>
            <span className="absolute inset-0 rounded-full bg-red-500 opacity-30 animate-ping" />
            <span className="absolute -inset-2 rounded-full border-2 border-red-500/40 animate-pulse" />
          </>
        )}

        <div className="relative z-10 flex flex-col items-center gap-1">
          {isSending ? (
            <Loader2 className="w-10 h-10 animate-spin text-white" />
          ) : isSuccess ? (
            <Radio className="w-10 h-10 text-white animate-pulse" />
          ) : (
            <AlertOctagon className="w-10 h-10 sm:w-12 sm:h-12 text-white stroke-[2.2] group-hover:scale-110 transition-transform" />
          )}

          <span className="text-xl sm:text-2xl font-black tracking-wider drop-shadow-sm">
            {isSending ? 'SENDING' : isSuccess ? 'ACTIVE' : 'SOS'}
          </span>

          <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase opacity-90">
            {isSending ? 'PLEASE WAIT' : isSuccess ? 'ALERT DISPATCHED' : 'PRESS FOR HELP'}
          </span>
        </div>
      </button>

      <p className="mt-3 text-xs font-semibold text-slate-600 flex items-center gap-1.5 text-center">
        <PhoneCall className="w-3.5 h-3.5 text-red-600 shrink-0" />
        <span>Transmits instant alert with GPS coordinates to Emergency Helpline 112</span>
      </p>
    </div>
  );
};
