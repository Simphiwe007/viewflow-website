"use client";

// Honest, defensible product facts — not unproven outcome claims.
// Replace with real client stats the moment you have them.
const bigStats = [
  { value: "48hrs", label: "Time to Go Live", sub: "Signup to automation" },
  { value: "24/7", label: "Always-On Follow-Up", sub: "Nights & weekends too" },
  { value: "Minutes", label: "First Response Time", sub: "Every single lead" },
  { value: "Auto", label: "Viewing Booking", sub: "Straight into your calendar" },
];

export default function Results() {
  return (
    <section id="results" style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(166,124,0,0.05) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(212,175,55,0.07)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#d4af37", letterSpacing: "0.06em", textTransform: "uppercase" }}>What To Expect</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            Built For <span className="gradient-text">Results</span>
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>
            What ViewFlow does for your pipeline from day one.
          </p>
        </div>

        {/* Big stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          border: "1px solid rgba(212,175,55,0.12)", borderRadius: 20, overflow: "hidden", marginBottom: 80,
        }}>
          {bigStats.map((s, i) => (
            <div key={i} style={{
              padding: "40px 28px", textAlign: "center",
              background: "rgba(15,23,41,0.9)",
              borderRight: i < bigStats.length - 1 ? "1px solid rgba(212,175,55,0.08)" : "none",
              position: "relative", overflow: "hidden",
            }}>
              <div className="shimmer-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
              <div className="gradient-text" style={{ fontSize: "clamp(30px,4.2vw,44px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 8 }}>{s.value}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 13, color: "#475569" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Founding clients — honest replacement for fabricated testimonials.
            Swap this whole block for real testimonials the moment you have them. */}
        <div className="card-glass" style={{ padding: "56px 40px", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <h3 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, marginBottom: 16, color: "#e2e8f0" }}>
            We're onboarding our founding clients now.
          </h3>
          <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.8, maxWidth: 520, margin: "0 auto" }}>
            Be one of the first agencies on ViewFlow. Founding clients get
            hands-on setup support and founding-member pricing — and real
            results from real agents will replace this note the moment we
            have them.
          </p>
        </div>
      </div>
    </section>
  );
}
