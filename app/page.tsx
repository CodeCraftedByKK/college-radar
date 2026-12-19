"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  COLLEGES,
  TYPE_LABELS,
  type College,
  type CollegeType,
} from "./colleges-data";

// Leaflet needs the browser, so the map loads on the client only
const IndiaMap = dynamic(() => import("./IndiaMap"), {
  ssr: false,
  loading: () => <div style={{ padding: 40, textAlign: "center" }}>Loading map…</div>,
});

type Mode = "nation" | "state";
type TypeFilter = "all" | CollegeType;

const TYPE_ORDER: TypeFilter[] = ["all", "iit", "nit", "iiit", "state", "private"];

function syncUrl(mode: Mode, state: string | null, type: TypeFilter) {
  const p = new URLSearchParams();
  p.set("mode", mode);
  if (mode === "state" && state) p.set("state", state);
  if (type !== "all") p.set("type", type);
  window.history.replaceState(null, "", `${window.location.pathname}?${p.toString()}#map`);
}

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="5" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.6" fill="#A3E635" />
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("nation");
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<TypeFilter>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [drawerCollege, setDrawerCollege] = useState<College | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeRef = useRef<HTMLButtonElement>(null);

  // Read initial state from the URL
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("mode") === "state") setMode("state");
    const s = p.get("state");
    if (s) setSelectedState(s);
    const t = p.get("type") as TypeFilter | null;
    if (t && TYPE_ORDER.includes(t)) setSelectedType(t);
  }, []);

  // Navbar shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes drawer and menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (drawerOpen) closeRef.current?.focus();
  }, [drawerOpen]);

  // Derived data
  const baseList =
    mode === "state" && selectedState
      ? COLLEGES.filter((c) => c.state === selectedState)
      : COLLEGES;
  const filtered =
    selectedType === "all" ? baseList : baseList.filter((c) => c.type === selectedType);
  const chipTypes = TYPE_ORDER.filter((t) => t === "all" || baseList.some((c) => c.type === t));
  const stateNeedsPick = mode === "state" && !selectedState;

  function changeMode(m: Mode) {
    const s = m === "nation" ? null : selectedState;
    setMode(m);
    setSelectedState(s);
    setSelectedType("all");
    syncUrl(m, s, "all");
  }

  function pickState(name: string) {
    setSelectedState(name);
    setSelectedType("all");
    syncUrl(mode, name, "all");
  }

  function pickType(t: TypeFilter) {
    setSelectedType(t);
    syncUrl(mode, selectedState, t);
  }

  function backToIndia() {
    setSelectedState(null);
    setSelectedType("all");
    syncUrl(mode, null, "all");
  }

  function openDrawer(c: College) {
    setDrawerCollege(c);
    setDrawerOpen(true);
  }

  const sidebarLabel = selectedType === "all" ? "Colleges" : TYPE_LABELS[selectedType];
  const sidebarTitle = stateNeedsPick
    ? "Select a state"
    : mode === "state" && selectedState
    ? `${selectedState} — ${sidebarLabel}`
    : sidebarLabel;
  const sidebarCount = stateNeedsPick
    ? "36 states and UTs"
    : `${filtered.length} ${filtered.length === 1 ? "college" : "colleges"}`;

  const navLinks = (
    <>
      <Link href="/predict">Predict</Link>
      <a href="#map">Colleges</a>
      <a href="#map">Map</a>
      <a href="#how-it-works">Cutoffs</a>
      <a href="#trust">Exams</a>
      <a href="#how-it-works">Resources</a>
    </>
  );

  return (
    <>
      {/* Header / Navbar */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`} id="siteHeader">
        <div className="container nav-inner">
          <div className="nav-left">
            <a href="#" className="logo" aria-label="College Radar Home">
              <LogoMark />
              <span>College Radar</span>
            </a>
            <nav className="nav-links" aria-label="Primary navigation">
              {navLinks}
            </nav>
          </div>

          <div className="nav-actions">
            <Link href="/signin" className="btn btn-outline">Sign in</Link>
            <Link href="/signup" className="btn btn-dark">Sign up</Link>
          </div>

          <button
            className="hamburger"
            id="hamburgerBtn"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        id="mobileMenu"
        role="dialog"
        aria-modal="false"
        aria-label="Mobile navigation"
        onClick={() => setMenuOpen(false)}
      >
        <nav className="mobile-nav-links">{navLinks}</nav>
        <div className="mobile-nav-actions">
          <Link href="/signin" className="btn btn-outline">Sign in</Link>
          <Link href="/signup" className="btn btn-dark">Sign up</Link>
        </div>
      </div>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-left">
              <span className="eyebrow-pill">
                <span className="eyebrow-dot" aria-hidden="true"></span>
                Built for JEE 2027 aspirants
              </span>

              <h1>Find the right college for your exact rank.</h1>

              <p className="subtitle">
                See real JoSAA opening and closing ranks, filter by category, gender, quota and home state, and explore every Indian engineering college on one interactive map.
              </p>

              <div className="hero-cta-row">
                <Link href="/predict" className="btn btn-dark btn-lg">
                  Predict my college
                  <Arrow />
                </Link>
                <a href="#map" className="text-link">Explore the map</a>
              </div>

              <div className="punchline-strip">
                <div className="punchline-item">
                  <span className="punchline-icon" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  Real JoSAA cutoffs, not guesses
                </div>
                <div className="punchline-item">
                  <span className="punchline-icon" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="10" r="3" /><path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z" /></svg>
                  </span>
                  Every IIT, NIT, IIIT and more, on one map
                </div>
                <div className="punchline-item">
                  <span className="punchline-icon" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" /></svg>
                  </span>
                  Know your Safe, Target and Reach colleges
                </div>
              </div>

              <div className="trust-row" id="trust">
                <span className="trust-label">Covers major engineering entrances</span>
                <div className="trust-badges">
                  <span className="trust-badge">JEE Main</span>
                  <span className="trust-badge">JEE Advanced</span>
                </div>
              </div>
            </div>

            {/* Bento grid */}
            <div className="bento-grid">
              {/* <a href="#map" className="bento-card bento-map-card" aria-label="Scroll to interactive India college map">
                <span className="bento-map-label">Interactive India Map</span>
                <span className="floating-badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
                <svg className="bento-map-svg" viewBox="0 0 220 210" fill="none" aria-hidden="true">
                  <path d="M92 14 L108 12 L119 24 L114 40 L127 50 L144 58 L162 64 L182 58 L194 68 L184 82 L170 86 L160 100 L148 118 L138 140 L128 164 L114 190 L102 198 L94 182 L88 158 L76 138 L66 116 L54 102 L40 94 L46 78 L60 72 L72 58 L78 40 L84 26 Z" fill="#F0F0F2" stroke="#D4D4D8" strokeWidth="1.5" />
                  <circle cx="96" cy="52" r="5" fill="#A3E635" stroke="#111111" strokeWidth="1.5" />
                  <circle cx="132" cy="78" r="5" fill="#111111" stroke="#A3E635" strokeWidth="1.5" />
                  <circle cx="74" cy="108" r="5" fill="#A3E635" stroke="#111111" strokeWidth="1.5" />
                  <circle cx="122" cy="128" r="5" fill="#65A30D" stroke="#111111" strokeWidth="1.5" />
                  <circle cx="102" cy="162" r="5" fill="#A3E635" stroke="#111111" strokeWidth="1.5" />
                  <circle cx="164" cy="78" r="4.5" fill="#A3E635" stroke="#111111" strokeWidth="1.5" />
                </svg>
              </a> */}

              <div className="bento-card bento-stat-card">
                <div>
                  <div className="stat-number">500+</div>
                  <p className="stat-desc">engineering colleges tracked across India</p>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <div className="progress-fill"></div>
                </div>
              </div>

              <div className="bento-card bento-dark-card">
                <div>
                  <div className="bento-eyebrow">— Cutoff insights</div>
                  <h2 className="bento-dark-title">Compare colleges by rank and category</h2>
                </div>
                <div className="insight-bars" aria-hidden="true">
                  <div className="insight-bar"></div>
                  <div className="insight-bar"></div>
                  <div className="insight-bar"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive map */}
        <section className="section" id="map" aria-labelledby="mapHeading">
          <div className="container">
            <div className="section-header">
              <h2 id="mapHeading">Explore every engineering college on the map</h2>
              <p className="subtitle">
                Switch between Nationwise categories and Statewise deep dives. Click any marker or list item to inspect rank ranges and branches.
              </p>
            </div>

            <div className="map-card">
              <div className="map-toolbar">
                <div className="mode-toggle" role="tablist" aria-label="Map view mode">
                  <button
                    className={`mode-btn ${mode === "nation" ? "active" : ""}`}
                    role="tab"
                    aria-selected={mode === "nation"}
                    onClick={() => changeMode("nation")}
                  >
                    Nationwise
                  </button>
                  <button
                    className={`mode-btn ${mode === "state" ? "active" : ""}`}
                    role="tab"
                    aria-selected={mode === "state"}
                    onClick={() => changeMode("state")}
                  >
                    Statewise
                  </button>
                </div>
                <span className="map-hint">
                  {stateNeedsPick
                    ? "Click a state to explore its colleges"
                    : "Hover a marker to preview • Click for college details"}
                </span>
              </div>

              <div className="filter-chips" role="group" aria-label="Filter colleges by category">
                {chipTypes.map((t) => {
                  const count = t === "all" ? baseList.length : baseList.filter((c) => c.type === t).length;
                  return (
                    <button
                      key={t}
                      className={`chip ${selectedType === t ? "active" : ""}`}
                      onClick={() => pickType(t)}
                    >
                      {TYPE_LABELS[t]}
                      <span className="chip-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="map-layout">
                <div className="map-stage">
                  <IndiaMap
                    colleges={stateNeedsPick ? [] : filtered}
                    mode={mode}
                    selectedState={selectedState}
                    hoveredId={hoveredId}
                    onPickState={pickState}
                    onOpen={openDrawer}
                    onHover={setHoveredId}
                  />

                  <div className="map-legend" aria-label="Marker color legend">
                    <span className="legend-item"><span className="legend-dot marker-iit"></span>IIT</span>
                    <span className="legend-item"><span className="legend-dot marker-nit"></span>NIT</span>
                    <span className="legend-item"><span className="legend-dot marker-iiit"></span>IIIT</span>
                    <span className="legend-item"><span className="legend-dot marker-state"></span>State</span>
                    <span className="legend-item"><span className="legend-dot marker-private"></span>Private</span>
                  </div>
                </div>

                <aside className="map-sidebar" aria-label="Colleges list">
                  <div className="sidebar-header">
                    <span className="sidebar-title">{sidebarTitle}</span>
                    <span className="sidebar-count">{sidebarCount}</span>
                  </div>
                  <button className="back-btn" hidden={!(mode === "state" && selectedState)} onClick={backToIndia}>
                    ← Back to India map
                  </button>
                  <ul className="college-list">
                    {stateNeedsPick ? (
                      <li className="empty-state">
                        Click any state on the India map to explore its engineering colleges.
                      </li>
                    ) : filtered.length === 0 ? (
                      <li className="empty-state">No colleges added for this state yet.</li>
                    ) : (
                      filtered.map((c) => (
                        <li key={c.college_id}>
                          <button
                            className={`college-item ${hoveredId === c.college_id ? "highlighted" : ""}`}
                            onMouseEnter={() => setHoveredId(c.college_id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => openDrawer(c)}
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

        {/* How it works */}
        <section className="section" id="how-it-works" aria-labelledby="howHeading">
          <div className="container">
            <div className="section-header">
              <h2 id="howHeading">How College Radar works</h2>
              <p className="subtitle">Three quick steps from your JEE rank to a realistic counselling list.</p>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <span className="step-num">1</span>
                <h3>Enter your rank and category</h3>
                <p>Add your JEE Main or JEE Advanced rank along with category, gender, quota, and home state.</p>
              </article>

              <article className="step-card">
                <span className="step-num">2</span>
                <h3>We match with real JoSAA cutoffs</h3>
                <p>Your profile is compared against historical opening and closing ranks across institutes and branches.</p>
              </article>

              <article className="step-card dark">
                <span className="step-num">3</span>
                <h3>See Safe, Target and Reach colleges</h3>
                <p>Prioritize your choices with clear probability tiers and explore every campus right on the India map.</p>
                <div className="badge-row">
                  <span className="badge badge-safe">Safe</span>
                  <span className="badge badge-target" style={{ border: "1px solid #3F3F46" }}>Target</span>
                  <span className="badge badge-reach">Reach</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section" style={{ paddingTop: 24 }}>
          <div className="container">
            <div className="cta-band">
              <div>
                <h2>Ready to find your college?</h2>
                <p>Stop scrolling through endless PDFs. Enter your rank once and build a focused, map-backed shortlist.</p>
              </div>
              <Link href="/predict" className="btn btn-lime btn-lg">
                Predict my college
                <Arrow />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a href="#" className="logo">
              <LogoMark />
              <span>College Radar</span>
            </a>
            <div className="footer-links">
              <a href="#how-it-works">About</a>
              <a href="#privacy">Privacy</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-disclaimer">
              Predictions are based on previous years&apos; JoSAA data and are not a guarantee of admission. Always verify with official sources.
            </p>
            <span>© 2026 College Radar</span>
          </div>
        </div>
      </footer>

      {/* College info drawer */}
      <div className={`drawer-backdrop ${drawerOpen ? "open" : ""}`} onClick={() => setDrawerOpen(false)}></div>
      <aside
        className={`info-drawer ${drawerOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="drawer-top">
            <span className={`type-tag ${drawerCollege?.type === "iit" ? "type-tag-iit" : ""}`}>
              {drawerCollege?.type.toUpperCase()}
            </span>
            <button className="drawer-close" ref={closeRef} aria-label="Close college details" onClick={() => setDrawerOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <h2 className="drawer-title" id="drawerTitle">{drawerCollege?.name ?? "College Name"}</h2>
          <p className="drawer-location">
            {drawerCollege ? `${drawerCollege.city}, ${drawerCollege.state}` : "City, State"}
          </p>

          <div className="drawer-section">
            <div className="drawer-label">Opening / Closing Rank Range</div>
            <div className="drawer-value">
              {drawerCollege
                ? `JoSAA rank range placeholder (ID: ${drawerCollege.college_id})`
                : "Connected via JoSAA cutoffs table (Supabase)"}
            </div>
          </div>

          <div className="drawer-section">
            <div className="drawer-label">Available Branches</div>
            <div className="drawer-value">{drawerCollege?.branches ?? "CSE, ECE, EE, ME & more"}</div>
          </div>
        </div>

        <div className="drawer-actions">
          <Link
            href={drawerCollege ? `/predict?college=${encodeURIComponent(drawerCollege.college_id)}` : "/predict"}
            className="btn btn-dark btn-lg"
          >
            Check my chances
          </Link>
          <Link
            href={drawerCollege ? `/colleges/${encodeURIComponent(drawerCollege.college_id)}` : "#map"}
            className="btn btn-outline btn-lg"
          >
            View details
          </Link>
        </div>
      </aside>
    </>
  );
}