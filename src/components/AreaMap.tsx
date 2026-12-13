"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { mapPins } from "@/lib/site";

export function AreaMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false });
      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        maxZoom: 18,
      }).addTo(map);
      const pts: [number, number][] = [];
      mapPins.forEach((p) => {
        pts.push([p.lat, p.lng]);
        const icon = L.divIcon({
          className: "",
          html: `<div class="aad-pin${p.home ? " home" : ""}"></div>`,
          iconSize: p.home ? [20, 20] : [14, 14],
          iconAnchor: p.home ? [10, 10] : [7, 7],
        });
        L.marker([p.lat, p.lng], { icon, title: p.name }).addTo(map!).bindTooltip(p.name);
      });
      map.fitBounds(L.latLngBounds(pts), { padding: [24, 24] });
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={ref} className="aad-map" role="region" aria-label="Service area map" />;
}
