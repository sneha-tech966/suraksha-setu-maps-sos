// SURAKSHA SETU - IncidentFeedback Component
import React from 'react';
import { Shield, Clock, MapPin, Phone, Users, Check, AlertCircle } from 'lucide-react';
import { IncidentFeedbackProps } from '../types';

export const IncidentFeedback: React.FC<IncidentFeedbackProps> = ({
  incident,
  onDismiss
}) => {
  return (
    <div
      id="incident-feedback-card"
      className="bg-white rounded-2xl border-2 border-emerald-500 shadow-xl overflow-hidden p-5 space-y-4"
    >
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b pb-3 border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                INCIDENT DISPATCH CREATED
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {incident.incidentId}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">
              Emergency Response Ticket Generated
            </h3>
          </div>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 underline"
          >
            Hide Summary
          </button>
        )}
      </div>

      {/* Grid of Key Incident Properties */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <span className="text-slate-500 font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Time Recorded</span>
          </span>
          <p className="text-sm font-bold text-slate-900 mt-1">{incident.timestamp}</p>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <span className="text-slate-500 font-medium flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>GPS Location</span>
          </span>
          <p className="text-xs font-mono font-bold text-slate-900 mt-1 truncate">
            {incident.location.lat}° N, {incident.location.lng}° E
          </p>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <span className="text-slate-500 font-medium flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>QRT Unit Status</span>
          </span>
          <p className="text-sm font-bold text-emerald-700 mt-1">Dispatched (6m ETA)</p>
        </div>
      </div>

      {/* Emergency Contacts Notified List */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-2">
        <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1">
          <Phone className="w-3.5 h-3.5 text-emerald-700" />
          <span>Automated Emergency Broadcast Recipients:</span>
        </span>

        <ul className="space-y-1 text-xs text-emerald-950 font-medium">
          {incident.emergencyContactsNotified.map((contact, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{contact}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-[11px] text-slate-500 text-center font-medium">
        Emergency incident details recorded with precise GPS coordinates and automated team assignment.
      </p>
    </div>
  );
};
