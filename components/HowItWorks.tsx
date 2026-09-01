"use client";

const CALENDLY = "https://calendly.com/viewflow-system/30min";

const steps = [
  { num: "01", icon: "🔍", title: "Free Pipeline Audit", desc: "We jump on a 30-minute call, analyse your current lead flow, and show you exactly where you're losing money. No fluff — just data and clarity.", duration: "30 min call", color: "#d4af37" },
  { num: "02", icon: "⚙️", title: "Custom System Build", desc: "We build your entire automated pipeline — lead capture, AI qualification, WhatsApp/email follow-up sequences, and calendar booking. Fully customised.", duration: "24–48 hours", color: "#a67c00" },
  { num: "03", icon: "🚀", title: "Go Live & Train", desc: "Your system launches. We walk you through your live dashboard, show you what's running, and make sure you know exactly how to review results.", duration: "Day 2–3", color: "#d4af37" },
  { num: "04", icon: "📈", title: "Viewings Roll In", desc: "Leads come in, AI qualifies them, sequences run automatically, appointments get booked into your calendar. You just show up for viewings.", duration: "Ongoing", color: "#a67c00" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{
      padding: "120px 0", position: "relative",
      background: "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.02) 50%, transparent 100%)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(212,175,55,0.07)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#d4af37", letterSpacing: "0.06em", textTransform: "uppercase" }}>Simple Process</span>
          </div>
          <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            From Zero to <span className="gradient-text">Fully Automated</span><br />in 4 Steps
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>
            You'll typically be up and running within 48 hours of our first call.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 32, marginBottom: 80 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "40px 20px", position: "relative" }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="desktop-only" style={{
                  position: "absolute", top: 60, right: "-16px", width: 32, height: 1,
                  background: "linear-gradient(90deg, rgba(212,175,55,0.3), transparent)",
                  display: "block",
                }} />
              )}

              {/* Icon circle */}
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                background: `${s.color}14`, border: `2px solid ${s.color}35`,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 24px", fontSize: 32,
                boxShadow: `0 0 30px ${s.color}18`, position: "relative",
              }}>
                {s.icon}
                <div style={{
                  position: "absolute", top: -8, right: -8,
                  width: 28, height: 28, borderRadius: "50%",
                  background: s.color, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 11, fontWeight: 900, color: "#020817",
                }}>{i + 1}</div>
              </div>

              {/* Duration badge */}
              <div style={{
                display: "inline-block", fontSize: 11, fontWeight: 700, color: s.color,
                background: `${s.color}12`, border: `1px solid ${s.color}25`,
                borderRadius: 100, padding: "4px 12px", marginBottom: 14,
                letterSpacing: "0.06em", textTransform: "uppercase",
              }}>{s.duration}</div>

              <h3 style={{ fontSize: 19, fontWeight: 800, color: "#f1f5f9", marginBottom: 12, letterSpacing: "-0.02em" }}>{s.title}</h3>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div style={{
          textAlign: "center", padding: "64px 40px",
          background: "rgba(15,23,41,0.6)", border: "1px solid rgba(212,175,55,0.12)",
          borderRadius: 24, position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative" }}>
            <p style={{ fontSize: 13, color: "#d4af37", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
              ⚡ Onboarding founding clients now — hands-on setup support included
            </p>
            <h3 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.03em", marginBottom: 16 }}>
              Ready to stop losing leads?
            </h3>
            <p style={{ fontSize: 17, color: "#64748b", maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.7 }}>
              Book your free 30-minute pipeline audit. We'll show you exactly how many viewings you're leaving on the table every month.
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-cta" style={{ fontSize: 17, padding: "18px 48px" }}>
              Book My Free Audit Now
              <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <p style={{ fontSize: 13, color: "#374151", marginTop: 16 }}>No commitment. No credit card. Just clarity.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
