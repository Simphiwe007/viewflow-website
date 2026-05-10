"use client";
import { useEffect, useRef, useState } from "react";

const CALENDLY = "https://calendly.com/viewflow-system/30min";
const WORDS = ["Predictable", "Automated", "Scalable", "Unstoppable"];

export default function Hero() {
  // Typewriter
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState(WORDS[0]);
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(WORDS[0].length);

  useEffect(() => {
    const t = setTimeout(() => {
      const word = WORDS[wordIdx];
      if (!deleting && charIdx < word.length) {
        setDisplayed(word.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === word.length) {
        setTimeout(() => setDeleting(true), 1800);
      } else if (deleting && charIdx > 0) {
        setDisplayed(word.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % WORDS.length);
      }
    }, deleting ? 55 : 95);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx]);

  // Counters
  const [counts, setCounts] = useState({ views: 0, rate: 0, agents: 0 });
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const targets = { views: 847, rate: 94, agents: 200 };
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = step / 60;
      const e = 1 - Math.pow(1 - p, 3);
      setCounts({ views: Math.floor(targets.views * e), rate: Math.floor(targets.rate * e), agents: Math.floor(targets.agents * e) });
      if (step >= 60) clearInterval(timer);
    }, 33);
  }, []);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", position: "relative", overflow: "hidden",
      paddingTop: 110, paddingBottom: 80,
    }}>
      {/* BG */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 55% at 50% -5%, rgba(0,212,255,0.13) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 70%, rgba(124,58,237,0.07) 0%, transparent 55%)",
      }} />

      {/* Floating orbs */}
      <div className="float" style={{
        position: "absolute", top: "22%", right: "8%", width: 280, height: 280,
        background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(45px)", pointerEvents: "none",
      }} />
      <div className="float-slow" style={{
        position: "absolute", bottom: "15%", left: "4%", width: 200, height: 200,
        background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.22)",
          borderRadius: 100, padding: "6px 18px", marginBottom: 32,
        }}>
          <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#00d4ff", display: "inline-block" }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: "#00d4ff", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            South Africa's #1 Real Estate Pipeline System
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(44px, 7.5vw, 84px)", fontWeight: 900,
          lineHeight: 1.06, letterSpacing: "-0.04em", marginBottom: 28, maxWidth: 950,
        }}>
          We Build{" "}
          <span style={{ display: "inline-block", minWidth: 10 }}>
            <span className="gradient-text">{displayed}</span>
            <span className="cursor gradient-text">|</span>
          </span>
          <br />
          <span style={{ color: "#f1f5f9" }}>Viewing Systems</span>
          <br />
          <span style={{ color: "#f1f5f9" }}>For Real Estate Agents</span>
        </h1>

        {/* Sub */}
        <p style={{
          fontSize: "clamp(16px, 2.2vw, 20px)", color: "#94a3b8",
          lineHeight: 1.75, maxWidth: 580, marginBottom: 44,
        }}>
          Stop chasing cold leads. We deploy an AI-powered pipeline that captures,
          qualifies, and books property viewing appointments —{" "}
          <strong style={{ color: "#e2e8f0" }}>automatically</strong>. You just show up.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginBottom: 60 }}>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-cta">
            Get Your Free Pipeline Audit
            <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
          <a href="#how-it-works" className="btn-ghost">
            See how it works
            <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          background: "rgba(15,23,41,0.85)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,212,255,0.12)", borderRadius: 16,
          overflow: "hidden", maxWidth: 680,
        }}>
          {[
            { val: `${counts.views}+`, label: "Viewings Booked", sub: "This quarter" },
            { val: `${counts.rate}%`, label: "Response Rate", sub: "AI follow-up" },
            { val: `${counts.agents}+`, label: "Agents Served", sub: "Across SA" },
          ].map((s, i) => (
            <div key={i} style={{
              flex: "1 1 160px", padding: "26px 28px",
              borderRight: i < 2 ? "1px solid rgba(0,212,255,0.08)" : "none",
              position: "relative", overflow: "hidden",
            }}>
              <div className="shimmer-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
              <div style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 900, color: "#00d4ff", letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 6 }}>{s.val}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0", marginBottom: 2 }}>{s.label}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Trust */}
        <div style={{ marginTop: 44, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
          <span style={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>Trusted by agents at:</span>
          {["RE/MAX", "Seeff", "Pam Golding", "Rawson", "Engel & Völkers"].map(b => (
            <span key={b} style={{ fontSize: 12, fontWeight: 800, color: "#334155", letterSpacing: "0.07em", textTransform: "uppercase" }}>{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
