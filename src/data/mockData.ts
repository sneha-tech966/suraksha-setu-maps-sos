// SURAKSHA SETU - Tourist Safety & Geo-Fence Data
import { TouristLocation, UnsafeZone, SOSIncident } from '../types';

export const INITIAL_TOURIST_LOCATION: TouristLocation = {
  id: "TOURIST-8842",
  name: "Priya Sharma",
  coordinates: {
    lat: 32.2432,
    lng: 77.1892
  },
  locationName: "Mall Road, Manali, Himachal Pradesh",
  accuracyMeters: 8,
  lastUpdated: "Just now",
  batteryLevel: 88,
  safetyStatus: "SAFE"
};

export const MOCK_UNSAFE_ZONES: UnsafeZone[] = [
  {
    id: "ZONE-01",
    name: "Beas River Flood Risk Zone",
    code: "UNSAFE-RIVER-01",
    severity: "CRITICAL",
    center: {
      lat: 32.2510,
      lng: 77.1820
    },
    radiusMeters: 450,
    description: "Rapid water level increase alert & slippery riverbed rock hazards. Tourist entry restricted without registered guide.",
    recommendedAction: "Move away from riverbank towards higher elevation immediately.",
    activeAlertCount: 14
  },
  {
    id: "ZONE-02",
    name: "Solang Cliff Edge & Avalanche Belt",
    code: "UNSAFE-CLIFF-02",
    severity: "HIGH",
    center: {
      lat: 32.2350,
      lng: 77.2010
    },
    radiusMeters: 600,
    description: "Unstable rockface and frequent loose soil landslides due to recent rainfall.",
    recommendedAction: "Stay strictly on paved walkways and avoid crossing warning barriers.",
    activeAlertCount: 8
  },
  {
    id: "ZONE-03",
    name: "Old Manali Unregulated Forest Trail",
    code: "CAUTION-TRAIL-03",
    severity: "MODERATE",
    center: {
      lat: 32.2590,
      lng: 77.1710
    },
    radiusMeters: 350,
    description: "Low cellular network coverage and wild fauna activity after 6:00 PM.",
    recommendedAction: "Avoid solo trekking after sunset. Carry power bank and emergency flashlight.",
    activeAlertCount: 3
  }
];

export const LOCATION_PRESETS = {
  safe: {
    name: "Mall Road Safe Hub",
    coordinates: { lat: 32.2432, lng: 77.1892 },
    locationName: "Mall Road Tourist Plaza, Manali",
    safetyStatus: "SAFE" as const,
    nearZoneName: undefined
  },
  caution: {
    name: "Solang Trail Boundary",
    coordinates: { lat: 32.2380, lng: 77.1980 },
    locationName: "Solang Trail Approach Road (Near Cliff Warning)",
    safetyStatus: "CAUTION" as const,
    nearZoneName: "Solang Cliff Edge & Avalanche Belt"
  },
  unsafe: {
    name: "Beas River Restricted Zone",
    coordinates: { lat: 32.2515, lng: 77.1825 },
    locationName: "Beas River Overflow Bank (Inside High Risk Belt)",
    safetyStatus: "UNSAFE" as const,
    nearZoneName: "Beas River Flood Risk Zone"
  }
};

export const MOCK_INCIDENT_TEMPLATE: SOSIncident = {
  incidentId: "INC-2026-9842",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  location: {
    lat: 32.2432,
    lng: 77.1892,
    addressName: "Mall Road Tourist Plaza, Manali"
  },
  status: "ACTIVE",
  responseTeamName: "HP Tourist Police Quick Response Team (QRT Unit 4)",
  estimatedArrivalMinutes: 6,
  emergencyContactsNotified: [
    "+91 98765 ***21 (Family Emergency Contact)",
    "Manali Police Station Command Center (112)",
    "Himachal Tourism Safety Cell"
  ]
};
