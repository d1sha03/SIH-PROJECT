import { io, type Socket } from "socket.io-client";
import type { Incident } from "@/lib/types";

export interface ServerEvents {
  "incident:created": (incident: Incident) => void;
  "incident:updated": (incident: Incident) => void;
  "unit:position": (payload: { unitId: string; coordinates: [number, number]; eta?: string }) => void;
  "capacity:updated": (payload: { hospitalId: string; traumaBeds: number; icuBeds: number }) => void;
}

let socket: Socket<ServerEvents> | null = null;

/** Connects only when a realtime origin is configured; the UI uses deterministic mock streams otherwise. */
export function getRealtimeClient() {
  const origin = process.env.NEXT_PUBLIC_REALTIME_URL;
  if (!origin || typeof window === "undefined") return null;
  if (!socket) socket = io(origin, { transports: ["websocket"], autoConnect: true, reconnectionDelayMax: 5_000 });
  return socket;
}

export function disconnectRealtimeClient() {
  socket?.disconnect();
  socket = null;
}
