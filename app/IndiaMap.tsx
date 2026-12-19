"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import L from "leaflet";
import type { FeatureCollection, Feature } from "geojson";
import statesData from "./india-states.json";
import type { College, CollegeType } from "./colleges-data";

const STATES = statesData as unknown as FeatureCollection;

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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoJsonRef = useRef<L.GeoJSON | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<globalThis.Map<string, L.CircleMarker>>(
    new globalThis.Map()
  );

  const callbacksRef = useRef({ onPickState, onOpen, onHover });
  callbacksRef.current = { onPickState, onOpen, onHover };

  const clickable = mode === "state";
  const activeState = mode === "state" ? selectedState : null;

  function styleFor(feature?: Feature): L.PathOptions {
    const name = feature?.properties?.st_nm as string | undefined;
    const selected = !!activeState && name === activeState;
    const dimmed = !!activeState && !selected;
    return {
      color: selected ? "#111111" : "#C4C4CA",
      weight: selected ? 1.6 : 0.8,
      fillColor: dimmed ? "#F1F1F3" : "#FFFFFF",
      fillOpacity: 1,
      interactive: clickable,
    };
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      scrollWheelZoom: false,
      zoomSnap: 0.25,
      minZoom: 3,
      maxZoom: 10,
      attributionControl: false,
    });

    map.fitBounds(INDIA_BOUNDS, { padding: [24, 24], maxZoom: 8, animate: false });

    const markersLayer = L.layerGroup().addTo(map);
    const markersById = markersByIdRef.current;

    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    return () => {
      markersLayer.clearLayers();
      markersById.clear();
      geoJsonRef.current?.remove();
      geoJsonRef.current = null;
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;

      if ("_leaflet_id" in el) {
        delete (el as HTMLDivElement & { _leaflet_id?: number })._leaflet_id;
      }
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    geoJsonRef.current?.remove();

    const layer = L.geoJSON(STATES, {
      style: (f) => styleFor(f),
      onEachFeature: (feature, featureLayer) => {
        const name = feature.properties?.st_nm as string | undefined;
        if (!clickable || !name) return;

        featureLayer.bindTooltip(name, { sticky: true });
        featureLayer.on({
          mouseover: (e) => {
            if (name !== activeState) {
              (e.target as L.Path).setStyle({ fillColor: "#ECFCCB" });
            }
          },
          mouseout: (e) => {
            (e.target as L.Path).setStyle(styleFor(feature));
          },
          click: () => {
            callbacksRef.current.onPickState(name);
          },
        });
      },
    }).addTo(map);

    geoJsonRef.current = layer;

    const rafId = requestAnimationFrame(() => {
      const currentMap = mapRef.current;
      if (!currentMap || !currentMap.getContainer().isConnected) return;

      let targetBounds: L.LatLngBoundsExpression = INDIA_BOUNDS;
      if (activeState) {
        const f = STATES.features.find((x) => x.properties?.st_nm === activeState);
        if (f) {
          const candidate = L.geoJSON(f).getBounds();
          if (candidate.isValid()) targetBounds = candidate;
        }
      }

      try {
        currentMap.stop();
        currentMap.invalidateSize({ animate: false });
        currentMap.fitBounds(targetBounds, {
          padding: [24, 24],
          maxZoom: 8,
          animate: false,
        });
      } catch {
        // Ignore transient transitions during unmount
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [clickable, activeState]);

  useEffect(() => {
    const layerGroup = markersLayerRef.current;
    if (!layerGroup) return;

    layerGroup.clearLayers();
    markersByIdRef.current.clear();

    for (const c of colleges) {
      const col = MARKER_COLORS[c.type];
      const marker = L.circleMarker([c.latitude, c.longitude], {
        radius: hoveredId === c.college_id ? 9 : 7,
        className: `dot marker-${c.type}`,
        fillColor: col.fill,
        color: col.stroke,
        weight: 1.5,
        fillOpacity: 1,
      });

      marker.bindTooltip(`${c.short_name} · ${c.city}, ${c.state}`, {
        direction: "top",
        offset: [0, -6],
      });

      marker.on({
        click: () => callbacksRef.current.onOpen(c),
        mouseover: () => callbacksRef.current.onHover(c.college_id),
        mouseout: () => callbacksRef.current.onHover(null),
      });

      marker.addTo(layerGroup);
      markersByIdRef.current.set(c.college_id, marker);
    }
  }, [colleges, hoveredId]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "clamp(420px, 62vh, 640px)",
        background: "transparent",
        borderRadius: "inherit",
        zIndex: 0,
      }}
    />
  );
}