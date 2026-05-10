"use client";

const testimonials = [
  {
    name: "Thabo Dlamini", role: "Senior Agent, RE/MAX Sandton", avatar: "TD", color: "#00d4ff",
    quote: "I went from 8 viewings a month to 34. Honestly thought it was too good to be true until I saw my calendar. ViewFlow just runs in the background and books appointments while I sleep.",
    before: "8", after: "34", metric: "viewings/month",
  },
  {
    name: "Priya Naidoo", role: "Sole Proprietor, Durban Coastal", avatar: "PN", color: "#7c3aed",
    quote: "The follow-up automation alone is worth every cent. I used to lose leads because I was too busy to call back in time. Now the system responds in minutes and books them straight in.",
    before: "22%", after: "91%", metric: "follow-up rate",
  },
  {
    name: "Johan van der Berg", role: "Principal Agent, Pam Golding Cape Town", avatar: "JV", color: "#10b981",
    quote: "Setup took 2 days. By end of week 1 I had 11 new viewing appointments from automated follow-up on leads I thought were dead. R180k in pipeline from 'dead' leads.",
    before: "R0", after: "R180k", metric: "recovered pipeline",
  },
  {
    name: "Naledi Mokoena", role: "New Agent, Seeff Pretoria", avatar: "NM", color: "#f59e0b",
    quote: "As a new agent I couldn't afford to lose a single lead. ViewFlow gave me a system that makes me look like I have an entire team. My manager thinks I hired a PA.",
    before: "3", after: "19", metric: "viewings/month",
  },
];

const bigStats = [
  { value: "94%", label: "Lead Response Rate", sub: "vs 18% industry average" },
  { value: "3.2×", label: "More Viewings Booked", sub: "Average client result" },
  { value: "R890k", label: "Extra Pipeline", sub: "Average in first 90 days" },
  { value: "48hrs", label: "Time to Go Live", sub: "From signup to automation" },
];

export default function Results() {
  return (
    <section id="results" style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(124,58,237,0.05) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(16,185,129,0.07)", border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#10b981", letterSpacing: "0.06em", textTransform: "uppercase" }}>Real Results</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            Numbers Don't <span className="gradient-text">Lie</span>
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>
            What our agents actually experience after going live with ViewFlow.
          </p>
        </div>

        {/* Big stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          border: "1px solid rgba(0,212,255,0.12)", borderRadius: 20, overflow: "hidden", marginBottom: 80,
        }}>
          {bigStats.map((s, i) => (
            <div key={i} style={{
              padding: "40px 28px", textAlign: "center",
              background: "rgba(15,23,41,0.9)",
              borderRight: i < bigStats.length - 1 ? "1px solid rgba(0,212,255,0.08)" : "none",
              position: "relative", overflow: "hidden",
            }}>
              <div className="shimmer-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
              <div className="gradient-text" style={{ fontSize: "clamp(36px,5vw,52px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 8 }}>{s.value}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 13, color: "#475569" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 24 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="card-glass" style={{ padding: "36px 30px", position: "relative" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.color}40`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.1)"; }}
            >
              <div style={{ fontSize: 46, lineHeight: 1, color: t.color, opacity: 0.25, fontFamily: "Georgia,serif", marginBottom: 14 }}>"</div>
              <div style={{ marginBottom: 14 }}>{"★★★★★".split("").map((s, j) => <span key={j} style={{ color: "#f59e0b", fontSize: 14 }}>{s}</span>)}</div>
              <p style={{ fontSize: 15, color: "#94a3b8", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>{t.quote}</p>

              {/* Stat pill */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: `${t.color}10`, border: `1px solid ${t.color}25`,
                borderRadius: 8, padding: "8px 14px", marginBottom: 24, fontSize: 13, color: "#94a3b8",
              }}>
                <span style={{ textDecoration: "line-through", color: "#374151" }}>{t.before}</span>
                <span style={{ color: "#475569" }}>→</span>
                <span style={{ color: t.color, fontWeight: 800 }}>{t.after}</span>
                <span>{t.metric}</span>
              </div>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `linear-gradient(135deg,${t.color}35,${t.color}15)`,
                  border: `2px solid ${t.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 800, color: t.color, flexShrink: 0,
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0" }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#475569" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
