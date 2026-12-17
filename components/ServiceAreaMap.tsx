"use client";

import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { siteConfig } from "@/lib/site";

const markerIconHtml = `
<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true" focusable="false">
  <path d="M16 1C7.716 1 1 7.716 1 16c0 10.541 15 25 15 25s15-14.459 15-25C31 7.716 24.284 1 16 1Z" fill="#0D7377" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="16" cy="16" r="5" fill="#FFFFFF"/>
</svg>
`;

export default function ServiceAreaMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | undefined;

    async function initializeMap() {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const serviceMap = L.map(containerRef.current, {
        center: [33.92, -84.45],
        zoom: 9,
        minZoom: 8,
        maxZoom: 12,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        scrollWheelZoom: false,
      });
      map = serviceMap;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(serviceMap);

      const positions = siteConfig.serviceAreas.map(
        (area) =>
          [area.coordinates.lat, area.coordinates.lng] as [number, number],
      );
      const bounds = L.latLngBounds(positions);

      const markerIcon = L.divIcon({
        className: "service-area-marker-icon",
        html: markerIconHtml,
        iconSize: [32, 42],
        iconAnchor: [16, 41],
        popupAnchor: [0, -38],
      });

      siteConfig.serviceAreas.forEach((area, index) => {
        const marker = L.marker(positions[index], {
          icon: markerIcon,
          keyboard: true,
          title: area.name,
          alt: area.name,
          riseOnHover: true,
        }).addTo(serviceMap);

        marker.bindTooltip(area.name, {
          direction: "top",
          offset: [0, -38],
          opacity: 1,
          className: "service-area-marker-label",
        });

        const popup = document.createElement("div");
        popup.className = "service-area-popup";
        const name = document.createElement("strong");
        name.textContent = area.name;
        const kind = document.createElement("span");
        kind.textContent =
          area.type === "City" ? "City served" : "County served";
        popup.append(name, kind);

        marker.bindPopup(popup);
      });

      serviceMap.fitBounds(bounds, {
        padding: [36, 36],
        maxZoom: 10,
      });
    }

    initializeMap().catch(() => undefined);

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      className="service-area-map-frame"
      role="region"
      aria-label="Map showing OJ Home Care service locations in Metro Atlanta"
    >
      <div ref={containerRef} className="service-area-map-canvas" />
    </div>
  );
}
