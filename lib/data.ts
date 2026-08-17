import type { EmergencyUnit, Hospital, Incident, MedicalProfile, Report } from "./types";

export const incidents: Incident[] = [
  { id: "GH-2048", title: "Multi-vehicle collision", location: "BMC Chowk · Jalandhar", coordinates: [48, 42], severity: "critical", status: "responding", confidence: 96.8, victims: 3, reportedAt: "10:42:18", eta: "02:14", distance: "1.8 km", vehicles: ["PB08 EV 2194", "PB10 CK 8872"], road: "NH-44 Connector", weather: "Light rain · 28°C", audioVerified: true },
  { id: "GH-2047", title: "Motorcycle impact", location: "Model Town Rd · Jalandhar", coordinates: [68, 64], severity: "severe", status: "dispatched", confidence: 93.4, victims: 1, reportedAt: "10:38:06", eta: "04:32", distance: "3.2 km", vehicles: ["PB08 DJ 4401"], road: "Urban arterial", weather: "Wet surface", audioVerified: true },
  { id: "GH-2046", title: "Pedestrian emergency", location: "Ladowali Road", coordinates: [31, 68], severity: "moderate", status: "verified", confidence: 88.9, victims: 1, reportedAt: "10:31:44", eta: "06:18", distance: "4.1 km", vehicles: ["Unknown hatchback"], road: "Two-lane road", weather: "Clear visibility", audioVerified: false },
  { id: "GH-2045", title: "Vehicle rollover", location: "Jalandhar Bypass · NH-44", coordinates: [76, 27], severity: "critical", status: "responding", confidence: 98.1, victims: 2, reportedAt: "10:22:11", eta: "01:52", distance: "1.2 km", vehicles: ["PB07 AX 1092"], road: "National highway", weather: "Light rain", audioVerified: true },
  { id: "GH-2044", title: "Minor intersection collision", location: "Nakodar Chowk", coordinates: [42, 78], severity: "resolved", status: "resolved", confidence: 91.2, victims: 0, reportedAt: "09:58:31", eta: "—", distance: "2.7 km", vehicles: ["PB08 FC 6211", "PB08 DR 9910"], road: "Signalized junction", weather: "Clear", audioVerified: false },
];

export const hospitals: Hospital[] = [
  { id: "H-01", name: "Civil Hospital Jalandhar", distance: "2.4 km", traumaBeds: 8, icuBeds: 5, occupancy: 68, status: "ready" },
  { id: "H-02", name: "Patel Hospital", distance: "3.1 km", traumaBeds: 4, icuBeds: 2, occupancy: 82, status: "limited" },
  { id: "H-03", name: "Capitol Hospital", distance: "5.8 km", traumaBeds: 11, icuBeds: 7, occupancy: 54, status: "ready" },
  { id: "H-04", name: "Sacred Heart Hospital", distance: "6.3 km", traumaBeds: 2, icuBeds: 0, occupancy: 94, status: "full" },
];

export const units: EmergencyUnit[] = [
  { id: "ALS-12", type: "ambulance", crew: "Dr. Mehar · Aman", status: "en-route", eta: "02:14", coordinates: [41, 58] },
  { id: "BLS-07", type: "ambulance", crew: "Paramedic K. Singh", status: "available", coordinates: [66, 35] },
  { id: "ALS-04", type: "ambulance", crew: "Dr. Aarav · Simran", status: "transporting", eta: "05:40", coordinates: [72, 69] },
  { id: "PCR-21", type: "police", crew: "SI P. Kaur", status: "en-route", eta: "03:02", coordinates: [35, 39] },
  { id: "PCR-14", type: "police", crew: "ASI R. Gill", status: "on-scene", coordinates: [49, 46] },
];

export const medicalProfile: MedicalProfile = {
  name: "Aarav Sharma", age: 28, bloodGroup: "O+", allergies: ["Penicillin"], conditions: ["Mild asthma"], emergencyContact: "Nisha Sharma · +91 98••• 41280"
};

export const reports: Report[] = [
  { id: "GH-2044", date: "17 Aug · 09:58", location: "Nakodar Chowk", severity: "resolved", responseTime: "3m 42s", units: "ALS-08, PCR-11", outcome: "Closed" },
  { id: "GH-2039", date: "17 Aug · 08:21", location: "GT Road", severity: "severe", responseTime: "4m 18s", units: "ALS-12", outcome: "Admitted" },
  { id: "GH-2028", date: "16 Aug · 22:04", location: "Urban Estate Ph-II", severity: "moderate", responseTime: "5m 09s", units: "BLS-07, PCR-04", outcome: "Treated on scene" },
  { id: "GH-2016", date: "16 Aug · 17:40", location: "Pathankot Chowk", severity: "critical", responseTime: "2m 51s", units: "ALS-04, PCR-21", outcome: "Stabilized" },
  { id: "GH-1997", date: "15 Aug · 19:17", location: "Model Town Road", severity: "severe", responseTime: "3m 56s", units: "ALS-03", outcome: "Admitted" },
  { id: "GH-1982", date: "15 Aug · 12:33", location: "Kapurthala Road", severity: "moderate", responseTime: "6m 12s", units: "BLS-10", outcome: "Closed" },
];

export const responseTrend = [
  { time: "00:00", response: 5.8, target: 5 }, { time: "04:00", response: 5.2, target: 5 },
  { time: "08:00", response: 4.8, target: 5 }, { time: "12:00", response: 4.1, target: 5 },
  { time: "16:00", response: 3.9, target: 5 }, { time: "20:00", response: 4.2, target: 5 },
  { time: "24:00", response: 3.7, target: 5 },
];

export const dailyIncidents = [
  { day: "Mon", incidents: 38, verified: 34 }, { day: "Tue", incidents: 47, verified: 43 },
  { day: "Wed", incidents: 42, verified: 39 }, { day: "Thu", incidents: 56, verified: 51 },
  { day: "Fri", incidents: 63, verified: 58 }, { day: "Sat", incidents: 71, verified: 67 },
  { day: "Sun", incidents: 49, verified: 46 },
];

export const fleetEfficiency = [
  { unit: "ALS-04", score: 96 }, { unit: "ALS-12", score: 92 }, { unit: "BLS-07", score: 87 },
  { unit: "ALS-03", score: 83 }, { unit: "BLS-10", score: 78 },
];
