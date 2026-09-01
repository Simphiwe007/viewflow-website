"use client";
import { useState, useEffect } from "react";

const CALENDLY = "https://calendly.com/viewflow-system/30min";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Problem", href: "#problem" },
    { label: "Solution", href: "#solution" },
    { label: "Results", href: "#results" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: scrolled ? "10px 0" : "18px 0",
        background: scrolled ? "rgba(2,8,23,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none",
        transition: "all 0.35s ease",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* LOGO */}
          <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 40, height: 40,
              background: "linear-gradient(135deg,#d4af37,#a67c00)",
              borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 19, color: "#020817",
              boxShadow: "0 0 20px rgba(212,175,55,0.4)",
              flexShrink: 0,
            }}>V</div>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
              ViewFlow <span style={{ color: "#d4af37" }}>Systems</span>
            </span>
          </a>

          {/* DESKTOP LINKS */}
          <div className="desktop-only" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {links.map(l => (
              <a key={l.href} href={l.href} style={{
                color: "#94a3b8", textDecoration: "none", fontSize: 14, fontWeight: 500,
                transition: "color 0.2s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#d4af37")}
                onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}
              >{l.label}</a>
            ))}
          </div>

          {/* DESKTOP CTA */}
          <div className="desktop-only" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer"
              style={{
                background: "linear-gradient(135deg,#d4af37,#a67c00)",
                color: "#020817", fontWeight: 800, padding: "10px 22px",
                borderRadius: 8, textDecoration: "none", fontSize: 14,
                boxShadow: "0 0 18px rgba(212,175,55,0.3)", transition: "all 0.3s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(212,175,55,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 0 18px rgba(212,175,55,0.3)"; }}
            >Book Free Audit →</a>
          </div>

          {/* MOBILE HAMBURGER */}
          <button className="mobile-only" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", padding: 4, display: "none" }}
          >
            {menuOpen
              ? <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" /></svg>
              : <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
            }
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div style={{
            background: "rgba(2,8,23,0.98)", borderTop: "1px solid rgba(212,175,55,0.1)",
            padding: "16px 24px 28px",
          }}>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                style={{
                  display: "block", color: "#94a3b8", textDecoration: "none",
                  fontSize: 16, fontWeight: 500, padding: "13px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >{l.label}</a>
            ))}
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer"
              style={{
                display: "block", background: "linear-gradient(135deg,#d4af37,#a67c00)",
                color: "#020817", fontWeight: 800, padding: "15px 24px",
                borderRadius: 8, textDecoration: "none", fontSize: 15,
                textAlign: "center", marginTop: 20,
              }}
            >Book Free Audit →</a>
          </div>
        )}
      </nav>
    </>
  );
}
