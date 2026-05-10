"use client";

const features = [
  { icon: "🤖", title: "AI Lead Qualification", desc: "Every new lead gets instantly scored by AI. High-intent leads go straight to booking. Low-intent get nurtured automatically until they're ready.", tag: "Instant", color: "#00d4ff" },
  { icon: "💬", title: "Multi-Channel Follow-Up", desc: "WhatsApp, email, and SMS sequences run on autopilot — 7 touch-points over 14 days so no warm lead ever slips through the cracks.", tag: "24/7 Active", color: "#7c3aed" },
  { icon: "📅", title: "Auto-Scheduling & Booking", desc: "Qualified leads self-book viewings directly into your calendar. No phone tag. No back-and-forth. Just confirmed appointments.", tag: "Zero Friction", color: "#06b6d4" },
  { icon: "📊", title: "Live Pipeline Dashboard", desc: "See every lead in real time — their stage, response status, and value. Know your conversion rate, response times, and weekly forecast at a glance.", tag: "Full Visibility", color: "#8b5cf6" },
  { icon: "🎯", title: "Lead Source Tracking", desc: "Know exactly which platforms produce your best leads. Double down on what works, cut what doesn't. Data-driven growth every month.", tag: "Smart Insights", color: "#ec4899" },
  { icon: "⚡", title: "48-Hour Go-Live Setup", desc: "We handle all integration, configuration, and testing. Your complete pipeline is live and booking appointments within 48 hours of signing up.", tag: "Fast Launch", color: "#f59e0b" },
];

const compare = [
  ["Follow-up speed", "Hours / Days", "Under 5 minutes"],
  ["Monthly viewings booked", "8–12", "25–40+"],
  ["Admin hours per week", "15+ hours", "Under 2 hours"],
  ["Lead response rate", "~18%", "~94%"],
  ["Pipeline visibility", "None", "Full real-time dashboard"],
  ["Time to go live", "Weeks of chaos", "48 hours flat"],
];

export default function Solution() {
  return (
    <section id="solution" style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,212,255,0.05) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#00d4ff", letterSpacing: "0.06em", textTransform: "uppercase" }}>Our Solution</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            Your Complete{" "}<span className="gradient-text">Viewing Machine</span>
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            6 automated systems working together to turn every lead into a booked viewing — without you lifting a finger.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(310px,1fr))", gap: 24, marginBottom: 80 }}>
          {features.map((f, i) => (
            <div key={i} className="card-glass" style={{ padding: "36px 30px", position: "relative", overflow: "hidden" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${f.color}40`; el.style.boxShadow = `0 20px 60px ${f.color}12`; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(0,212,255,0.1)"; el.style.boxShadow = ""; }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${f.color},transparent)` }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <span style={{ fontSize: 34 }}>{f.icon}</span>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: f.color, background: `${f.color}14`,
                  border: `1px solid ${f.color}28`, borderRadius: 100, padding: "4px 12px",
                  letterSpacing: "0.06em", textTransform: "uppercase",
                }}>{f.tag}</span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "#f1f5f9", marginBottom: 12, letterSpacing: "-0.02em" }}>{f.title}</h3>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.75 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div style={{ background: "rgba(15,23,41,0.85)", border: "1px solid rgba(0,212,255,0.12)", borderRadius: 20, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0,
            padding: "20px 36px", borderBottom: "1px solid rgba(255,255,255,0.05)", textAlign: "center",
          }}>
            <div />
            <div style={{ fontSize: 13, fontWeight: 700, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.06em" }}>Without ViewFlow</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#00d4ff", textTransform: "uppercase", letterSpacing: "0.06em" }}>With ViewFlow</div>
          </div>
          {compare.map(([label, before, after], i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0,
              padding: "16px 36px", borderBottom: i < compare.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              alignItems: "center",
            }}>
              <div style={{ fontSize: 14, color: "#94a3b8", fontWeight: 500 }}>{label}</div>
              <div style={{ fontSize: 14, color: "#475569", textAlign: "center" }}>✗ {before}</div>
              <div style={{ fontSize: 14, color: "#00d4ff", fontWeight: 700, textAlign: "center" }}>✓ {after}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
