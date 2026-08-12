// SURAKSHA SETU - EmergencyStatus Component
import React from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw, XCircle, ShieldCheck, Phone, Radio, MapPin } from 'lucide-react';
import { EmergencyStatusProps } from '../types';

export const EmergencyStatus: React.FC<EmergencyStatusProps> = ({
  sosState,
  incident,
  errorMessage,
  onRetry,
  onCancelSOS
}) => {
  if (sosState === 'IDLE' || sosState === 'CONFIRMING') {
    return null;
  }

  return (
    <div
      id="emergency-status-card"
      className="w-full rounded-2xl overflow-hidden border-2 shadow-xl transition-all duration-300"
    >
      {/* SENDING / LOADING STATE */}
      {sosState === 'SENDING' && (
        <div className="bg-slate-900 text-white p-5 space-y-4 border-slate-700">
          <div className="flex items-center gap-3">
            <Loader2 className="w-7 h-7 text-red-500 animate-spin shrink-0" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                TRANSMITTING EMERGENCY SOS
              </span>
              <h3 className="text-lg font-bold text-white">
                Connecting to Emergency Response Network...
              </h3>
            </div>
          </div>

          <div className="bg-slate-800/90 rounded-xl p-3.5 border border-slate-700 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>1. GPS Coordinates Acquired (Precise 8m)</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>2. Emergency Payload Encrypted</span>
            </div>
            <div className="flex items-center gap-2 text-amber-300 animate-pulse">
              <Radio className="w-3.5 h-3.5" />
              <span>3. Broadcasting packet to Emergency Dispatch (112)...</span>
            </div>
          </div>
        </div>
      )}

      {/* ERROR STATE */}
      {sosState === 'ERROR' && (
        <div className="bg-red-50 border-red-300 text-red-950 p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <XCircle className="w-7 h-7 text-red-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-700">
                  TRANSMISSION FAILED
                </span>
                <h3 className="text-lg font-bold text-red-950">
                  Unable to Send Emergency SOS
                </h3>
                <p className="text-sm font-medium text-red-800 mt-1">
                  {errorMessage || "Network timeout or weak cellular signal in restricted zone. Please retry immediately."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              id="btn-retry-sos"
              onClick={onRetry}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-sm text-white bg-red-600 hover:bg-red-700 shadow-md transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry SOS Transmission Now</span>
            </button>

            <a
              href="tel:112"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Direct Call 112 Helpline</span>
            </a>
          </div>
        </div>
      )}

      {/* SUCCESS STATE */}
      {sosState === 'SUCCESS' && incident && (
        <div className="bg-gradient-to-r from-emerald-900 to-slate-900 text-white p-5 space-y-4 border-emerald-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-800/80 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500 text-white animate-pulse">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-white uppercase tracking-wider">
                    SOS DISPATCHED
                  </span>
                  <span className="text-xs text-emerald-300 font-mono">
                    ID: {incident.incidentId}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white mt-0.5">
                  Emergency Alert Active & Received
                </h3>
              </div>
            </div>

            <button
              id="btn-cancel-active-sos"
              onClick={onCancelSOS}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-center self-start sm:self-auto"
            >
              Resolve / Cancel Alert
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Assigned Response Team:</span>
              <p className="text-sm font-bold text-emerald-300 mt-1">{incident.responseTeamName}</p>
              <p className="text-slate-300 mt-0.5">Est. Arrival: <strong>{incident.estimatedArrivalMinutes} mins</strong></p>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Captured Coordinates:</span>
              <p className="text-xs font-mono font-bold text-white mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-400" />
                <span>{incident.location.lat}° N, {incident.location.lng}° E</span>
              </p>
              <p className="text-slate-300 mt-0.5 truncate">{incident.location.addressName}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
