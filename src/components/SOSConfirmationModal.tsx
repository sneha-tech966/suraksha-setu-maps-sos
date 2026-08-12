// SURAKSHA SETU - SOSConfirmationModal Component
import React, { useEffect, useState } from 'react';
import { AlertOctagon, MapPin, ShieldAlert, X, Radio, ArrowRight, ShieldCheck } from 'lucide-react';
import { SOSConfirmationModalProps } from '../types';

export const SOSConfirmationModal: React.FC<SOSConfirmationModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  location
}) => {
  const [countdown, setCountdown] = useState<number>(5);
  const [autoDispatch, setAutoDispatch] = useState<boolean>(true);

  // Auto dispatch timer effect
  useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      setAutoDispatch(true);
      return;
    }

    if (!autoDispatch) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onConfirm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, autoDispatch, onConfirm]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      id="sos-confirmation-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      <div
        id="sos-confirmation-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border-2 border-red-500 overflow-hidden text-slate-900 animate-scale-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sos-modal-title"
      >
        {/* Top Emergency Red Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/20 text-white animate-pulse">
              <AlertOctagon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-100">
                SURAKSHA SETU EMERGENCY ASSISTANCE
              </span>
              <h2 id="sos-modal-title" className="text-lg sm:text-xl font-extrabold text-white">
                Confirm Emergency SOS Alert
              </h2>
            </div>
          </div>

          <button
            id="btn-close-sos-modal"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-red-100 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Cancel Emergency SOS"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-medium text-red-950">
              Are you sure you want to trigger an emergency alert? Your live GPS coordinates and tourist ID will be transmitted immediately to the nearest Emergency Response Team.
            </p>
          </div>

          {/* Location & Metadata Payload Summary */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Transmitted Emergency Payload:
            </span>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <MapPin className="w-4 h-4 text-red-600 shrink-0" />
              <span className="truncate">{location.locationName}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1 font-mono">
              <div>Latitude: <strong className="text-slate-900">{location.coordinates.lat}° N</strong></div>
              <div>Longitude: <strong className="text-slate-900">{location.coordinates.lng}° E</strong></div>
              <div>Tourist ID: <strong className="text-slate-900">{location.id}</strong></div>
              <div>Safety State: <strong className="text-red-600 uppercase">{location.safetyStatus}</strong></div>
            </div>
          </div>

          {/* Auto-Dispatch Countdown Indicator */}
          {autoDispatch && (
            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl text-xs text-amber-900">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-amber-600 animate-ping" />
                <span>Auto-dispatching in <strong>{countdown}s</strong></span>
              </div>
              <button
                type="button"
                onClick={() => setAutoDispatch(false)}
                className="text-[11px] font-bold text-amber-800 hover:underline"
              >
                Pause Auto Timer
              </button>
            </div>
          )}
        </div>

        {/* Modal Action Buttons */}
        <div className="bg-slate-100 px-5 py-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
          <button
            id="btn-cancel-sos"
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-sm text-slate-700 bg-white hover:bg-slate-200 border border-slate-300 transition-colors text-center"
          >
            Cancel / False Alarm
          </button>

          <button
            id="btn-confirm-sos"
            type="button"
            onClick={onConfirm}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-extrabold text-sm text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200 transition-all"
          >
            <AlertOctagon className="w-4 h-4" />
            <span>Confirm & Send SOS Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
