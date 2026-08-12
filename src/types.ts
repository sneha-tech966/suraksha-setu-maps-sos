// SURAKSHA SETU - Data Types & Component Props
import { ReactNode } from 'react';

export type SafetyStatus = 'SAFE' | 'CAUTION' | 'UNSAFE';

export type ZoneSeverity = 'CRITICAL' | 'HIGH' | 'MODERATE';

export type SOSState = 'IDLE' | 'CONFIRMING' | 'SENDING' | 'SUCCESS' | 'ERROR';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface TouristLocation {
  id: string;
  name: string;
  coordinates: LatLng;
  locationName: string;
  accuracyMeters: number;
  lastUpdated: string;
  batteryLevel: number;
  safetyStatus: SafetyStatus;
  nearZoneName?: string;
}

export interface UnsafeZone {
  id: string;
  name: string;
  code: string;
  severity: ZoneSeverity;
  center: LatLng;
  radiusMeters: number;
  description: string;
  recommendedAction: string;
  polygon?: LatLng[];
  activeAlertCount?: number;
}

export interface SOSIncident {
  incidentId: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
    addressName: string;
  };
  status: 'ACTIVE' | 'DISPATCHED' | 'RESOLVED';
  responseTeamName: string;
  estimatedArrivalMinutes: number;
  emergencyContactsNotified: string[];
}

export interface MapSectionProps {
  location: TouristLocation;
  unsafeZones: UnsafeZone[];
  safetyStatus: SafetyStatus;
  onLocationChange?: (newPos: LatLng) => void;
  selectedZoneId?: string | null;
  onSelectZone?: (zoneId: string | null) => void;
  showUnsafeZones?: boolean;
}

export interface LocationMarkerProps {
  location: TouristLocation;
  isDragging?: boolean;
}

export interface UnsafeZoneLayerProps {
  zones: UnsafeZone[];
  selectedZoneId?: string | null;
  onSelectZone?: (zoneId: string) => void;
}

export interface MapControlsProps {
  onRecenter: () => void;
  onToggleZones: () => void;
  showZones: boolean;
  onToggleMapStyle?: () => void;
  currentStyle?: 'satellite' | 'roadmap';
  zoomIn?: () => void;
  zoomOut?: () => void;
}

export interface SafetyStatusBadgeProps {
  status: SafetyStatus;
  locationName: string;
  nearZoneName?: string;
  compact?: boolean;
}

export interface SafetyWarningProps {
  status: SafetyStatus;
  zone: UnsafeZone | null;
  onDismiss: () => void;
  onFocusOnMap: () => void;
}

export interface SOSButtonProps {
  sosState: SOSState;
  onSOSClick: () => void;
  disabled?: boolean;
  compact?: boolean;
}

export interface SOSConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  location: TouristLocation;
}

export interface EmergencyStatusProps {
  sosState: SOSState;
  incident: SOSIncident | null;
  errorMessage?: string | null;
  onRetry: () => void;
  onCancelSOS: () => void;
}

export interface IncidentFeedbackProps {
  incident: SOSIncident;
  onDismiss?: () => void;
}

export interface StatusBadgeProps {
  label: string;
  variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  icon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export interface DemoControlPanelProps {
  safetyStatus: SafetyStatus;
  setSafetyStatus: (status: SafetyStatus) => void;
  setPresetLocation: (presetKey: 'safe' | 'caution' | 'unsafe') => void;
  triggerMockSOSError: boolean;
  setTriggerMockSOSError: (val: boolean) => void;
  resetAll: () => void;
  simulatedGpsActive: boolean;
  setSimulatedGpsActive: (val: boolean) => void;
}
