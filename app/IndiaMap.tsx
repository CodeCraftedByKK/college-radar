"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import L from "leaflet";
import type { FeatureCollection, Feature } from "geojson";
import { MapContainer, GeoJSON, CircleMarker, Tooltip, useMap } from "react-leaflet";
import statesData from "./india-states.json";
import type { College, CollegeType } from "./colleges-data";

const STATES = statesData as unknown as FeatureCollection;

// Whole India incl. Andaman & Nicobar, Lakshadweep, J&K and Ladakh
const INDIA_BOUNDS: L.LatLngBoundsExpression = [
  [6, 68],
  [37.5, 97.5],
];

const MARKER_COLORS: Record<CollegeType, { fill: string; stroke: string }> = {
  iit: { fill: "#A3E635", stroke: "#111111" },
  nit: { fill: "#111111", stroke: "#A3E635" },
  iiit: { fill: "#65A30D", stroke: "#111111" },
  state: { fill: "#FFFFFF", stroke: "#111111" },
  private: { fill: "#D9F99D", stroke: "#111111" },
};

function Fit({ state }: { state: string | null }) {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    let bounds: L.LatLngBoundsExpression = INDIA_BOUNDS;
    if (state) {
      const f = STATES.features.find((x) => x.properties?.st_nm === state);
      if (f) bounds = L.geoJSON(f).getBounds();
    }
    map.fitBounds(bounds, { padding: [24, 24], maxZoom: 8, animate: true });
  }, [map, state]);
  return null;
}

interface Props {
  colleges: College[];
  mode: "nation" | "state";
  selectedState: string | null;
  hoveredId: string | null;
  onPickState: (name: string) => void;
  onOpen: (c: College) => void;
  onHover: (id: string | null) => void;
}

export default function IndiaMap({
  colleges,
  mode,
  selectedState,
  hoveredId,
  onPickState,
  onOpen,
  onHover,
}: Props) {
  const clickable = mode === "state";

  function styleFor(feature?: Feature) {
    const name = feature?.properties?.st_nm as string | undefined;
    const selected = !!selectedState && name === selectedState;
    const dimmed = !!selectedState && !selected;
    return {
      color: selected ? "#111111" : "#C4C4CA",
      weight: selected ? 1.6 : 0.8,
      fillColor: dimmed ? "#F1F1F3" : "#FFFFFF",
      fillOpacity: 1,
      interactive: clickable,
    };
  }

  return (
    <MapContainer
      bounds={INDIA_BOUNDS}
      scrollWheelZoom={false}
      zoomSnap={0.25}
      minZoom={3}
      maxZoom={10}
      attributionControl={false}
      style={{
        width: "100%",
        height: "clamp(420px, 62vh, 640px)",
        background: "transparent",
        borderRadius: "inherit",
        zIndex: 0,
      }}
    >
      <Fit state={mode === "state" ? selectedState : null} />

      <GeoJSON
        key={`${mode}-${selectedState ?? "all"}`}
        data={STATES}
        style={(f) => styleFor(f)}
        onEachFeature={(feature, layer) => {
          if (!clickable) return;
          const name = feature.properties?.st_nm as string;
          layer.bindTooltip(name, { sticky: true });
          layer.on({
            mouseover: (e) => {
              if (name !== selectedState) (e.target as L.Path).setStyle({ fillColor: "#ECFCCB" });
            },
            mouseout: (e) => (e.target as L.Path).setStyle(styleFor(feature)),
            click: () => onPickState(name),
          });
        }}
      />

      {colleges.map((c) => {
        const col = MARKER_COLORS[c.type];
        return (
          <CircleMarker
            key={c.college_id}
            center={[c.latitude, c.longitude]}
            radius={hoveredId === c.college_id ? 9 : 7}
            pathOptions={{
              className: `dot marker-${c.type}`,
              fillColor: col.fill,
              color: col.stroke,
              weight: 1.5,
              fillOpacity: 1,
            }}
            eventHandlers={{
              click: () => onOpen(c),
              mouseover: () => onHover(c.college_id),
              mouseout: () => onHover(null),
            }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              {c.short_name} · {c.city}, {c.state}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}