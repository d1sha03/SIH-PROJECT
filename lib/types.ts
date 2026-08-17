export type Role = "citizen" | "ambulance" | "hospital" | "police" | "admin";
export type Severity = "critical" | "severe" | "moderate" | "resolved";
export type IncidentStatus = "detected" | "verified" | "dispatched" | "responding" | "resolved";

export interface Incident {
  id: string;
  title: string;
  location: string;
  coordinates: [number, number];
  severity: Severity;
  status: IncidentStatus;
  confidence: number;
  victims: number;
  reportedAt: string;
  eta: string;
  distance: string;
  vehicles: string[];
  road: string;
  weather: string;
  audioVerified: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  distance: string;
  traumaBeds: number;
  icuBeds: number;
  occupancy: number;
  status: "ready" | "limited" | "full";
}

export interface EmergencyUnit {
  id: string;
  type: "ambulance" | "police";
  crew: string;
  status: "available" | "en-route" | "on-scene" | "transporting";
  eta?: string;
  coordinates: [number, number];
}

export interface Report {
  id: string;
  date: string;
  location: string;
  severity: Severity;
  responseTime: string;
  units: string;
  outcome: string;
}

export interface MedicalProfile {
  name: string;
  age: number;
  bloodGroup: string;
  allergies: string[];
  conditions: string[];
  emergencyContact: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
