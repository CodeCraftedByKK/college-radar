"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { COLLEGES, TYPE_LABELS, type College, type CollegeType } from "../colleges-data";
import Header from "../components/header";
import Footer from "../components/footer";

// Leaflet needs the browser, so the map loads on the client only
const IndiaMap = dynamic(() => import("../IndiaMap"), {
  ssr: false,
  loading: () => <div style={{ padding: 40, textAlign: "center" }}>Loading map…</div>,
});

type TypeFilter = "all" | CollegeType;

const TYPE_ORDER: TypeFilter[] = ["all", "iit", "nit", "iiit", "state", "private"];
const STATES = [...new Set(COLLEGES.map((c) => c.state))].sort();

const control: React.CSSProperties = {
  flex: "1 1 220px",
  minWidth: 0,
  padding: "12px 16px",
  border: "1px solid #e2e2e2",
  borderRadius: 999,
  background: "#fff",
  font: "inherit",
};

export default function MapPage() {
  const [mode, setMode] = useState<"nation" | "state">("nation");
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [type, setType] = useState<TypeFilter>("all");
  const [search, setSearch] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selected, setSelected] = useState<College | null>(null);

  // Escape closes the details panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const query = search.trim().toLowerCase();
  const baseList = COLLEGES.filter(
    (c) =>
      (mode === "nation" || !selectedState || c.state === selectedState) &&
      (!query || `${c.name} ${c.city} ${c.state}`.toLowerCase().includes(query))
  );
  const filtered = type === "all" ? baseList : baseList.filter((c) => c.type === type);
  const needsState = mode === "state" && !selectedState;

  function changeMode(next: "nation" | "state") {
    setMode(next);
    setSelectedState(null);
    setType("all");
  }

  function pickState(name: string) {
    setMode(name ? "state" : "nation");
    setSelectedState(name || null);
    setType("all");
  }

  return (
    <>
      <Header />

      <main>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h1>College map</h1>
              <p className="subtitle">Search by name or city, pick a state, and click a college to see its details.</p>
            </div>

            <div className="map-card">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <input
                  type="search"
                  aria-label="Search colleges"
                  placeholder="Search college, city or state"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={control}
                />
                <select
                  aria-label="Choose a state"
                  value={selectedState ?? ""}
                  onChange={(e) => pickState(e.target.value)}
                  style={control}
                >
                  <option value="">All states</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="map-toolbar">
                <div className="mode-toggle" role="tablist" aria-label="Map view mode">
                  {(["nation", "state"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={mode === m}
                      className={`mode-btn ${mode === m ? "active" : ""}`}
                      onClick={() => changeMode(m)}
                    >
                      {m === "nation" ? "Nationwise" : "Statewise"}
                    </button>
                  ))}
                </div>
                <span className="map-hint">
                  {needsState ? "Click a state to explore its colleges" : "Click a marker for college details"}
                </span>
              </div>

              <div className="filter-chips" role="group" aria-label="Filter colleges by category">
                {TYPE_ORDER.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`chip ${type === t ? "active" : ""}`}
                    onClick={() => setType(t)}
                  >
                    {TYPE_LABELS[t]}
                    <span className="chip-count">
                      {t === "all" ? baseList.length : baseList.filter((c) => c.type === t).length}
                    </span>
                  </button>
                ))}
              </div>

              <div className="map-layout">
                <div className="map-stage">
                  <IndiaMap
                    colleges={needsState ? [] : filtered}
                    mode={mode}
                    selectedState={selectedState}
                    hoveredId={hoveredId}
                    onPickState={pickState}
                    onOpen={setSelected}
                    onHover={setHoveredId}
                  />
                  <div className="map-legend" aria-label="Marker color legend">
                    {TYPE_ORDER.filter((t) => t !== "all").map((t) => (
                      <span key={t} className="legend-item">
                        <span className={`legend-dot marker-${t}`}></span>
                        {TYPE_LABELS[t]}
                      </span>
                    ))}
                  </div>
                </div>

                <aside className="map-sidebar" aria-label="Colleges list">
                  <div className="sidebar-header">
                    <span className="sidebar-title">{selectedState ?? "Colleges"}</span>
                    <span className="sidebar-count">{needsState ? "Select a state" : `${filtered.length} found`}</span>
                  </div>
                  {mode === "state" && selectedState && (
                    <button type="button" className="back-btn" onClick={() => changeMode("nation")}>
                      ← Back to India map
                    </button>
                  )}
                  <ul className="college-list">
                    {needsState ? (
                      <li className="empty-state">Click any state on the map, or choose one above.</li>
                    ) : filtered.length === 0 ? (
                      <li className="empty-state">No colleges match your search.</li>
                    ) : (
                      filtered.map((c) => (
                        <li key={c.college_id}>
                          <button
                            type="button"
                            className={`college-item ${hoveredId === c.college_id ? "highlighted" : ""}`}
                            onMouseEnter={() => setHoveredId(c.college_id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => setSelected(c)}
                          >
                            <span>
                              <span className="college-item-name">{c.name}</span>
                              <span className="college-item-meta">{c.city}, {c.state}</span>
                            </span>
                            <span className={`type-tag ${c.type === "iit" ? "type-tag-iit" : ""}`}>{c.type}</span>
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <div className={`drawer-backdrop ${selected ? "open" : ""}`} onClick={() => setSelected(null)}></div>
      <aside
        className={`info-drawer ${selected ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
        aria-hidden={!selected}
      >
        {selected && (
          <>
            <div>
              <div className="drawer-top">
                <span className={`type-tag ${selected.type === "iit" ? "type-tag-iit" : ""}`}>
                  {selected.type.toUpperCase()}
                </span>
                <button type="button" className="drawer-close" aria-label="Close college details" onClick={() => setSelected(null)}>
                  ✕
                </button>
              </div>
              <h2 className="drawer-title" id="drawerTitle">{selected.name}</h2>
              <p className="drawer-location">{selected.city}, {selected.state}</p>

              <div className="drawer-section">
                <div className="drawer-label">Available branches</div>
                <div className="drawer-value">{selected.branches ?? "Not added yet"}</div>
              </div>
              <div className="drawer-section">
                <div className="drawer-label">Cutoffs, fees and placements</div>
                <div className="drawer-value">Coming soon</div>
              </div>
            </div>

            <div className="drawer-actions">
              <Link href={`/predict?college=${encodeURIComponent(selected.college_id)}`} className="btn btn-dark btn-lg">
                Check my chances
              </Link>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selected.name} ${selected.city}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg"
              >
                Get directions
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  );
}