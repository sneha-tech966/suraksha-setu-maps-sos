// SURAKSHA SETU - Standalone Maps + Geo-Fence UI + SOS Feature Prototype
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SafetyStatusBadge } from './components/SafetyStatusBadge';
import { SafetyWarning } from './components/SafetyWarning';
import { MapSection } from './components/MapSection';
import { UnsafeZoneLayer } from './components/UnsafeZoneLayer';
import { SOSButton } from './components/SOSButton';
import { SOSConfirmationModal } from './components/SOSConfirmationModal';
import { EmergencyStatus } from './components/EmergencyStatus';
import { IncidentFeedback } from './components/IncidentFeedback';
import { DemoControlPanel } from './components/DemoControlPanel';
import { INITIAL_TOURIST_LOCATION, MOCK_UNSAFE_ZONES, LOCATION_PRESETS, MOCK_INCIDENT_TEMPLATE } from './data/mockData';
import { TouristLocation, SafetyStatus, SOSState, SOSIncident, LatLng, UnsafeZone } from './types';
import { MapPin, ShieldAlert, AlertTriangle, Layers, Radio, PhoneCall } from 'lucide-react';

export default function App() {
  // Core State
  const [location, setLocation] = useState<TouristLocation>(INITIAL_TOURIST_LOCATION);
  const [safetyStatus, setSafetyStatus] = useState<SafetyStatus>('SAFE');
  const [showUnsafeZones, setShowUnsafeZones] = useState<boolean>(true);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [warningDismissed, setWarningDismissed] = useState<boolean>(false);

  // SOS State Machine
  const [sosState, setSosState] = useState<SOSState>('IDLE');
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState<boolean>(false);
  const [currentIncident, setCurrentIncident] = useState<SOSIncident | null>(null);
  const [sosErrorMessage, setSosErrorMessage] = useState<string | null>(null);

  // Demo Control States
  const [triggerMockSOSError, setTriggerMockSOSError] = useState<boolean>(false);
  const [simulatedGpsActive, setSimulatedGpsActive] = useState<boolean>(false);

  // Distance calculator to auto-evaluate Geo-Fence status
  const checkGeofence = (pos: LatLng) => {
    let newStatus: SafetyStatus = 'SAFE';
    let matchedZoneName: string | undefined = undefined;

    for (const zone of MOCK_UNSAFE_ZONES) {
      // Approximate Euclidean distance in meters
      const R = 6371000;
      const dLat = (zone.center.lat - pos.lat) * (Math.PI / 180);
      const dLng = (zone.center.lng - pos.lng) * (Math.PI / 180);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(pos.lat * (Math.PI / 180)) *
          Math.cos(zone.center.lat * (Math.PI / 180)) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);
      const distanceMeters = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

      if (distanceMeters <= zone.radiusMeters) {
        newStatus = 'UNSAFE';
        matchedZoneName = zone.name;
        break;
      } else if (distanceMeters <= zone.radiusMeters + 350) {
        newStatus = 'CAUTION';
        matchedZoneName = zone.name;
      }
    }

    setSafetyStatus(newStatus);
    setLocation((prev) => ({
      ...prev,
      coordinates: pos,
      safetyStatus: newStatus,
      nearZoneName: matchedZoneName
    }));

    if (newStatus !== 'SAFE') {
      setWarningDismissed(false);
    }
  };

  // Handle location changes (from map clicks or preset jumps)
  const handleLocationChange = (newPos: LatLng) => {
    checkGeofence(newPos);
  };

  // Jump to location preset
  const handleSetPresetLocation = (presetKey: 'safe' | 'caution' | 'unsafe') => {
    const preset = LOCATION_PRESETS[presetKey];
    setLocation((prev) => ({
      ...prev,
      coordinates: preset.coordinates,
      locationName: preset.locationName,
      safetyStatus: preset.safetyStatus,
      nearZoneName: preset.nearZoneName
    }));
    setSafetyStatus(preset.safetyStatus);
    setWarningDismissed(false);
  };

  // Simulated GPS movement loop
  useEffect(() => {
    if (!simulatedGpsActive) return;

    const interval = setInterval(() => {
      setLocation((prev) => {
        // Step slightly towards the river unsafe zone
        const stepLat = (MOCK_UNSAFE_ZONES[0].center.lat - prev.coordinates.lat) * 0.08;
        const stepLng = (MOCK_UNSAFE_ZONES[0].center.lng - prev.coordinates.lng) * 0.08;

        const nextPos = {
          lat: Number((prev.coordinates.lat + stepLat).toFixed(4)),
          lng: Number((prev.coordinates.lng + stepLng).toFixed(4))
        };

        checkGeofence(nextPos);
        return { ...prev, coordinates: nextPos };
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [simulatedGpsActive]);

  // SOS Trigger Handlers
  const handleSOSTrigger = () => {
    if (sosState === 'IDLE' || sosState === 'ERROR') {
      setSosState('CONFIRMING');
      setIsConfirmationModalOpen(true);
    }
  };

  const handleConfirmSOS = () => {
    setIsConfirmationModalOpen(false);
    setSosState('SENDING');
    setSosErrorMessage(null);

    // Simulate Network Request Delay
    setTimeout(() => {
      if (triggerMockSOSError) {
        setSosState('ERROR');
        setSosErrorMessage("Network Timeout in Deep Valley Zone. Cellular Signal Lost (Code: 504).");
      } else {
        const incidentData: SOSIncident = {
          ...MOCK_INCIDENT_TEMPLATE,
          incidentId: `INC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          location: {
            lat: location.coordinates.lat,
            lng: location.coordinates.lng,
            addressName: location.locationName
          }
        };

        setCurrentIncident(incidentData);
        setSosState('SUCCESS');
      }
    }, 1800);
  };

  const handleCancelConfirmation = () => {
    setIsConfirmationModalOpen(false);
    if (sosState === 'CONFIRMING') {
      setSosState('IDLE');
    }
  };

  const handleResetSOS = () => {
    setSosState('IDLE');
    setCurrentIncident(null);
    setSosErrorMessage(null);
  };

  const handleResetAll = () => {
    setLocation(INITIAL_TOURIST_LOCATION);
    setSafetyStatus('SAFE');
    setWarningDismissed(false);
    setSosState('IDLE');
    setCurrentIncident(null);
    setSosErrorMessage(null);
    setTriggerMockSOSError(false);
    setSimulatedGpsActive(false);
    setSelectedZoneId(null);
  };

  const activeZone = MOCK_UNSAFE_ZONES.find((z) => z.name === location.nearZoneName) || MOCK_UNSAFE_ZONES[0];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Responsive Grid Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 space-y-6">
        
        {/* Safety Status Banner */}
        <section aria-label="Tourist Safety Status">
          <SafetyStatusBadge
            status={safetyStatus}
            locationName={location.locationName}
            nearZoneName={location.nearZoneName}
          />
        </section>

        {/* Geo-Fence Warning Banner (Triggered when entering or approaching unsafe zone) */}
        {!warningDismissed && safetyStatus !== 'SAFE' && (
          <section aria-label="Geo-Fence Warning Alert" className="animate-fade-in">
            <SafetyWarning
              status={safetyStatus}
              zone={activeZone}
              onDismiss={() => setWarningDismissed(true)}
              onFocusOnMap={() => {
                setSelectedZoneId(activeZone.id);
                setShowUnsafeZones(true);
              }}
            />
          </section>
        )}

        {/* SOS Emergency Response Card (State Machine Display) */}
        {sosState !== 'IDLE' && sosState !== 'CONFIRMING' && (
          <section aria-label="Active SOS Status">
            <EmergencyStatus
              sosState={sosState}
              incident={currentIncident}
              errorMessage={sosErrorMessage}
              onRetry={handleConfirmSOS}
              onCancelSOS={handleResetSOS}
            />
          </section>
        )}

        {/* Incident Creation Feedback Card (On Success) */}
        {sosState === 'SUCCESS' && currentIncident && (
          <section aria-label="Incident Details Feedback">
            <IncidentFeedback incident={currentIncident} />
          </section>
        )}

        {/* Primary Split View: Map + SOS Panel & Zone List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Interactive GIS Map */}
          <div className="lg:col-span-8 space-y-6">
            <section aria-label="Interactive Tourist Safety Map">
              <MapSection
                location={location}
                unsafeZones={MOCK_UNSAFE_ZONES}
                safetyStatus={safetyStatus}
                onLocationChange={handleLocationChange}
                selectedZoneId={selectedZoneId}
                onSelectZone={(id) => {
                  if (id === 'all') {
                    setShowUnsafeZones((prev) => !prev);
                  } else {
                    setSelectedZoneId(id);
                    setShowUnsafeZones(true);
                  }
                }}
                showUnsafeZones={showUnsafeZones}
              />
            </section>
          </div>

          {/* Right Column: Emergency SOS Trigger + Unsafe Zone Directory */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* SOS Trigger Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg p-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wider">
                  Emergency Incident Dispatch
                </h3>
              </div>

              <p className="text-xs text-slate-600">
                Pressing this button opens the emergency confirmation protocol to broadcast your GPS coordinates to Himachal Police and Emergency Responders.
              </p>

              {/* SOS Button */}
              <SOSButton
                sosState={sosState}
                onSOSClick={handleSOSTrigger}
                disabled={sosState === 'SENDING'}
              />
            </div>

            {/* Unsafe Zones Directory List */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg p-5 space-y-3">
              <div className="flex items-center justify-between border-b pb-2.5 border-slate-200">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Restricted & Unsafe Zones ({MOCK_UNSAFE_ZONES.length})
                  </h3>
                </div>
                <button
                  onClick={() => setShowUnsafeZones(!showUnsafeZones)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  {showUnsafeZones ? 'Hide Layers' : 'Show Layers'}
                </button>
              </div>

              {showUnsafeZones ? (
                <UnsafeZoneLayer
                  zones={MOCK_UNSAFE_ZONES}
                  selectedZoneId={selectedZoneId}
                  onSelectZone={(id) => setSelectedZoneId(id)}
                />
              ) : (
                <p className="text-xs text-slate-500 py-3 text-center italic">
                  Unsafe zone overlay hidden. Click "Show Layers" above to toggle.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Testing Controls Section */}
        <section aria-label="Location & Safety Testing Controls">
          <DemoControlPanel
            safetyStatus={safetyStatus}
            setSafetyStatus={setSafetyStatus}
            setPresetLocation={handleSetPresetLocation}
            triggerMockSOSError={triggerMockSOSError}
            setTriggerMockSOSError={setTriggerMockSOSError}
            resetAll={handleResetAll}
            simulatedGpsActive={simulatedGpsActive}
            setSimulatedGpsActive={setSimulatedGpsActive}
          />
        </section>

      </main>

      {/* SOS Confirmation Modal */}
      <SOSConfirmationModal
        isOpen={isConfirmationModalOpen}
        onConfirm={handleConfirmSOS}
        onCancel={handleCancelConfirmation}
        location={location}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 px-6 border-t border-slate-800 text-center mt-auto">
        <p className="font-bold text-slate-200">
          SURAKSHA SETU — Tourist Safety & Emergency Assistance
        </p>
        <p className="text-[11px] text-slate-500 mt-1">
          Real-time location monitoring, geo-fence warning alerts, and emergency dispatch system.
        </p>
      </footer>
    </div>
  );
}
