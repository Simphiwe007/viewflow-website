"use client";

const CALENDLY = "https://calendly.com/viewflow-system/30min";

const plans = [
  {
    name: "Starter",
    price: "R2,500",
    period: "/month",
    desc: "Perfect for solo agents ready to systemise their lead pipeline.",
    color: "#00d4ff",
    popular: false,
    features: [
      "AI lead qualification",
      "WhatsApp follow-up automation",
      "Calendar booking integration",
      "Up to 100 leads/month",
      "Basic pipeline dashboard",
      "Email support",
      "48-hour setup",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: "R5,000",
    period: "/month",
    desc: "For serious agents and small teams ready to scale aggressively.",
    color: "#7c3aed",
    popular: true,
    features: [
      "Everything in Starter",
      "Email + SMS sequences",
      "Multi-source lead tracking",
      "Unlimited leads/month",
      "Advanced analytics dashboard",
      "Lead source ROI reporting",
      "Priority support (WhatsApp)",
      "Monthly strategy review call",
      "Custom branding on sequences",
    ],
    cta: "Start with Growth",
  },
  {
    name: "Agency",
    price: "Custom",
    period: "",
    desc: "For agency principals managing multiple agents and high lead volumes.",
    color: "#10b981",
    popular: false,
    features: [
      "Everything in Growth",
      "Multi-agent dashboard",
      "Team performance tracking",
      "Custom integrations",
      "Dedicated account manager",
      "White-label options",
      "SLA support guarantee",
    ],
    cta: "Book a Call",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124,58,237,0.04) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />
      <div className="neon-line" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(124,58,237,0.07)", border: "1px solid rgba(124,58,237,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.06em", textTransform: "uppercase" }}>Transparent Pricing</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            Simple Pricing.<br /><span className="gradient-text">Serious Results.</span>
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            One extra viewing per month covers your subscription. You'll book 10–20 more.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 24, alignItems: "start" }}>
          {plans.map((p, i) => (
            <div key={i} style={{
              background: p.popular ? "rgba(124,58,237,0.08)" : "rgba(15,23,41,0.8)",
              backdropFilter: "blur(20px)",
              border: p.popular ? "2px solid rgba(124,58,237,0.5)" : "1px solid rgba(0,212,255,0.1)",
              borderRadius: 20, padding: "40px 32px",
              position: "relative", overflow: "hidden",
              transform: p.popular ? "scale(1.03)" : "scale(1)",
              boxShadow: p.popular ? "0 0 60px rgba(124,58,237,0.2)" : "none",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { if (!p.popular) { e.currentTarget.style.borderColor = `${p.color}40`; e.currentTarget.style.transform = "translateY(-4px)"; } }}
              onMouseLeave={e => { if (!p.popular) { e.currentTarget.style.borderColor = "rgba(0,212,255,0.1)"; e.currentTarget.style.transform = ""; } }}
            >
              {p.popular && (
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: "linear-gradient(90deg, #7c3aed, #00d4ff)",
                }} />
              )}
              {p.popular && (
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  background: "linear-gradient(135deg,#7c3aed,#00d4ff)",
                  color: "#fff", fontSize: 11, fontWeight: 800,
                  padding: "4px 12px", borderRadius: 100, letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}>Most Popular</div>
              )}

              <div style={{ marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: p.color, textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.name}</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 12 }}>
                <span style={{ fontSize: "clamp(36px,5vw,48px)", fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.04em" }}>{p.price}</span>
                <span style={{ fontSize: 16, color: "#64748b", fontWeight: 500 }}>{p.period}</span>
              </div>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6, marginBottom: 32 }}>{p.desc}</p>

              {/* Features */}
              <div style={{ marginBottom: 36 }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                    <span style={{ color: p.color, fontSize: 14, marginTop: 1, flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>

              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{
                display: "block", textAlign: "center", textDecoration: "none",
                padding: "15px 24px", borderRadius: 10, fontWeight: 800, fontSize: 15,
                transition: "all 0.3s ease",
                background: p.popular ? "linear-gradient(135deg,#7c3aed,#00d4ff)" : "transparent",
                color: p.popular ? "#fff" : p.color,
                border: p.popular ? "none" : `1px solid ${p.color}40`,
                boxShadow: p.popular ? "0 8px 30px rgba(124,58,237,0.4)" : "none",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
              >{p.cta} →</a>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div style={{
          marginTop: 64, textAlign: "center", padding: "40px 40px",
          background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.15)",
          borderRadius: 16,
        }}>
          <div style={{ fontSize: 36, marginBottom: 16 }}>🛡️</div>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", marginBottom: 10 }}>
            30-Day Results Guarantee
          </h3>
          <p style={{ fontSize: 16, color: "#64748b", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            If you don't book at least 5 additional viewings in your first 30 days, we work for free until you do. Zero risk. Full commitment from our side.
          </p>
        </div>
      </div>
    </section>
  );
}
