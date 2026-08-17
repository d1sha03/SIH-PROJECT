"use client";

import { useEffect, useRef } from "react";

/**
 * Token-aware Mapbox underlay. The cinematic vector map remains the zero-config
 * fallback, so secure deployments can inject NEXT_PUBLIC_MAPBOX_TOKEN without
 * changing any dashboard component.
 */
export function MapboxUnderlay() {
  const node = useRef<HTMLDivElement>(null);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (!token || !node.current) return;
    let disposed = false;
    let map: import("mapbox-gl").Map | undefined;
    void import("mapbox-gl").then(({ default: mapboxgl }) => {
      if (disposed || !node.current) return;
      mapboxgl.accessToken = token;
      map = new mapboxgl.Map({
        container: node.current,
        style: "mapbox://styles/mapbox/dark-v11",
        center: [75.5762, 31.3260],
        zoom: 13.4,
        bearing: -12,
        pitch: 48,
        interactive: false,
        attributionControl: false,
      });
    });
    return () => { disposed = true; map?.remove(); };
  }, [token]);

  if (!token) return null;
  return <div className="mapbox-underlay" ref={node} aria-hidden="true"/>;
}
