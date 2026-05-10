"use client";

const problems = [
  {
    icon: "📞",
    title: "You're chasing ghosts",
    desc: "Leads go cold in hours. You call twice, send one WhatsApp, then move on. Meanwhile your competitor just booked that viewing.",
    stat: "78%",
    statLabel: "of leads need 5+ follow-ups before responding",
  },
  {
    icon: "⏰",
    title: "Admin is eating your selling time",
    desc: "You're spending 3+ hours daily on data capture, manual follow-ups, and scheduling — time that should be on viewings.",
    stat: "3hrs",
    statLabel: "wasted daily on tasks that can be automated",
  },
  {
    icon: "📉",
    title: "Your pipeline is unpredictable",
    desc: "Some months are great, some are dead. No system, no consistency, no forecast. You can't grow what you can't measure.",
    stat: "62%",
    statLabel: "of agents have zero structured lead pipeline",
  },
  {
    icon: "💸",
    title: "You're leaking R180k/year",
    desc: "At R15k commission per deal and 12 leads lost monthly from slow follow-up — the math is brutal. It's money already in your hands.",
    stat: "R180k",
    statLabel: "lost annually from slow follow-up alone",
  },
];

export default function Problem() {
  return (
    <section id="problem" style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div className="neon-line" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(239,68,68,0.04) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#ef4444", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              The Real Problem
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(32px,5vw,56px)", fontWeight: 900,
            letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20,
          }}>
            You're Working Hard.{" "}
            <span className="gradient-text-gold">Not Smart.</span>
          </h2>
          <p style={{ fontSize: 18, color: "#64748b", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Every real estate agent in SA faces these exact 4 problems. Most just live with them. You don't have to.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(265px,1fr))", gap: 24 }}>
          {problems.map((p, i) => (
            <div key={i} className="card-glass" style={{ padding: "36px 30px", position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: "linear-gradient(90deg, transparent, rgba(239,68,68,0.5), transparent)",
              }} />
              <div style={{ position: "absolute", top: 18, right: 20, fontSize: 11, fontWeight: 700, color: "#374151", letterSpacing: "0.12em" }}>0{i + 1}</div>
              <div style={{ fontSize: 38, marginBottom: 20 }}>{p.icon}</div>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: "#f1f5f9", marginBottom: 12, letterSpacing: "-0.02em" }}>{p.title}</h3>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.75, marginBottom: 24 }}>{p.desc}</p>
              <div style={{
                padding: "13px 16px", background: "rgba(239,68,68,0.06)",
                borderRadius: 10, border: "1px solid rgba(239,68,68,0.15)",
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: "#ef4444", letterSpacing: "-0.02em" }}>{p.stat}</span>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>{p.statLabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Punch line */}
        <div style={{
          marginTop: 64, textAlign: "center", padding: "48px 40px",
          background: "linear-gradient(135deg, rgba(239,68,68,0.06), rgba(239,68,68,0.02))",
          border: "1px solid rgba(239,68,68,0.15)", borderRadius: 20,
        }}>
          <p style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 700, color: "#f1f5f9", marginBottom: 10, lineHeight: 1.5 }}>
            The average agent loses <span style={{ color: "#ef4444" }}>12 qualified leads</span> every single month — just from slow follow-up.
          </p>
          <p style={{ fontSize: 16, color: "#64748b" }}>
            At R15,000 commission per deal, that's{" "}
            <span style={{ color: "#f59e0b", fontWeight: 800 }}>R180,000/year</span> walking out the door.
          </p>
        </div>
      </div>
    </section>
  );
}
