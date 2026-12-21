"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function LogoMark() {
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

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/predict", label: "Predict" },
  // { href: "/#map", label: "Colleges" },
  { href: "/map", label: "Map" },
  // { href: "/#how-it-works", label: "Cutoffs" },
  // { href: "/#trust", label: "Exams" },
  // { href: "/#how-it-works", label: "Resources" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // undefined = still checking, null = logged out
  const [email, setEmail] = useState<string | null | undefined>(undefined);

  // Keep the header in step with sign in / sign out
  useEffect(() => {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session ? session.user.email ?? "" : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // Navbar shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const navLinks = LINKS.map((l) => (
    <Link key={l.label} href={l.href} className={pathname === l.href ? "active" : undefined}>
      {l.label}
    </Link>
  ));

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`} id="siteHeader">
        <div className="container nav-inner">
          <div className="nav-left">
            <Link href="/" className="logo" aria-label="College Radar Home">
              <LogoMark />
              <span>College Radar</span>
            </Link>
            <nav className="nav-links" aria-label="Primary navigation">
              {navLinks}
            </nav>
          </div>

          <div className="nav-actions">
            {email === null && (
              <>
                <Link href="/login" className="btn btn-outline">Sign in</Link>
                <Link href="/signup" className="btn btn-dark">Sign up</Link>
              </>
            )}
            {typeof email === "string" && (
              <Link href="/profile" className="profile-icon" aria-label="My profile" title={email}>
                {email.charAt(0).toUpperCase() || "U"}
              </Link>
            )}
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
          {email === null && (
            <>
              <Link href="/login" className="btn btn-outline">Sign in</Link>
              <Link href="/signup" className="btn btn-dark">Sign up</Link>
            </>
          )}
          {typeof email === "string" && (
            <Link href="/profile" className="btn btn-dark">My profile</Link>
          )}
        </div>
      </div>
    </>
  );
}