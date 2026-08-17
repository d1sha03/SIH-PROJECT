"use client";

import { motion } from "framer-motion";
import { Ambulance, Building2, Car, Crosshair, MapPin, Navigation, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { MapboxUnderlay } from "./mapbox-underlay";

export function CityMap({ compact = false, heatmap = false, className }: { compact?: boolean; heatmap?: boolean; className?: string }) {
  return <div className={cn(compact ? "map-panel" : "city-wrap", className)}>
    <div className="city-canvas">
      <MapboxUnderlay />
      <div className="map-grid" />
      <div className="map-block block-a" /><div className="map-block block-b" /><div className="map-block block-c" /><div className="map-block block-d" />
      <div className="road road-a" /><div className="road road-b" /><div className="road road-c" /><div className="road road-d" />
      {!compact && <div className="map-topbar"><div className="map-title"><Crosshair size={13} color="#ff7e42" /> Jalandhar Urban Grid</div><span className="map-live">Live intelligence</span></div>}
      <div className="map-route" />
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="accident-pulse" />
      <div className="ambulance-pin"><Ambulance size={15} /></div>
      <div className="police-pin"><Shield size={14} /></div>
      <div className="hospital-pin"><Building2 size={14} /></div>
      {heatmap && <><div className="traffic-heat heat-a"/><div className="traffic-heat heat-b"/><div className="traffic-heat heat-c"/></>}
    </div>
    {!compact && <>
      <div className="float-card float-incident"><div className="float-label">AI incident confidence</div><div className="float-value">96.8%</div><div className="confidence-track"><div className="confidence-fill" /></div><div className="float-meta"><span className="status-dot bg-[#ff6d29]" /> Collision verified</div></div>
      <div className="float-card float-response"><div className="float-label">Nearest response</div><div className="float-value">02:14</div><div className="float-meta"><Ambulance size={12} color="#ff8750" /> ALS-12 · En route</div></div>
    </>}
    {compact && <><div className="map-hud"><div className="hud-chip"><span className="status-dot bg-[#38d39f]" /> <strong>24</strong> Units online</div><div className="hud-chip"><MapPin size={11}/><strong>5</strong> Live incidents</div></div><div className="map-zoom"><button aria-label="Zoom in">+</button><button aria-label="Recenter map"><Navigation size={12}/></button><button aria-label="Zoom out">−</button></div></>}
  </div>;
}

export function DetectionVideo({ cinematic = false, small = false }: { cinematic?: boolean; small?: boolean }) {
  if (small) return <div className="selected-video"><div className="selected-video-head"><span className="rec-label"><i className="status-dot bg-[#ff4d4d]"/> CAM 14</span><span className="status-badge critical">Live</span></div><div className="street-scene"/><div className="vehicle-shape"/><div className="ai-box car"><span className="ai-tag">Collision · 96%</span></div><div className="scan-line"/></div>;
  return <div className={cinematic ? "cinematic-video" : "video-frame"}>
    <div className={cinematic ? "video-overlay-head" : "camera-label"}><span className="rec-label"><i className="status-dot bg-[#ff4d4d]" /> JAL-CCTV-014 · Live</span>{cinematic && <span className="camera-time">17 AUG 2026 · 10:42:18 IST</span>}</div>
    {!cinematic && <span className="camera-time">10:42:18:004</span>}
    <div className="street-scene"/><div className="street-line"/><div className="vehicle-shape"/>
    <div className="ai-box car"><span className="ai-tag">Vehicle · Collision 96%</span></div>
    <div className="ai-box bike"><span className="ai-tag">Bike · 93%</span></div><div className="scan-line"/>
    {cinematic && <div className="video-controls"><div className="scrubber"/><div className="control-row-video"><div className="control-buttons"><span>▶</span><span>Live analysis</span></div><span>00:08 / 00:14 · 1.0×</span><span>1080p · AI Overlay ON</span></div></div>}
  </div>;
}

export function MiniIncidentMap() {
  return <div className="map-panel"><CityMap compact /><div className="float-card float-incident"><div className="float-label">Active zone</div><div className="float-value">BMC Chowk</div><div className="float-meta"><Car size={12} color="#ff8750" /> Congestion rising</div></div></div>;
}
