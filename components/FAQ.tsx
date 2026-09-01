"use client";
import { useState } from "react";

const faqs = [
  { q: "How quickly can I go live?", a: "You'll typically go live within 48 hours of your onboarding call. We handle the entire setup — all you need to do is give us access to your calendar and answer a few questions about your business." },
  { q: "Do I need technical skills to use this?", a: "Zero. You'll log into a clean dashboard and see your leads, pipeline stages, and booked appointments. Everything is automated in the background. If you can check WhatsApp, you can use ViewFlow." },
  { q: "What platforms does it integrate with?", a: "We integrate with your existing WhatsApp and email, plus calendar booking for viewings. Ask us about your specific listing platforms on the call — if we don't support it yet, we'll tell you honestly and talk through options." },
  { q: "Will the automated messages feel robotic to my leads?", a: "That's the goal to avoid — every sequence is written specifically for South African real estate conversations: conversational, professional, and personalised with the lead's name and property details, not generic templates." },
  { q: "What happens if a lead replies with something complex?", a: "The AI handles common responses automatically. Anything complex or out-of-scope gets flagged and forwarded to you immediately with full context, so you can step in at the right moment." },
  { q: "Can I cancel anytime?", a: "Yes, no lock-in contracts. We'll also export all your lead data so you keep everything you've built." },
  { q: "Is this only for residential agents?", a: "Primarily yes — but book a call and we'll tell you honestly whether it's the right fit for your specific market, including commercial." },
  { q: "What makes ViewFlow different from other CRMs?", a: "We're not a CRM — we're a done-for-you automation system. A CRM stores your data. ViewFlow actively follows up, qualifies, and books viewings on your behalf. It does the work." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" style={{ padding: "120px 0", position: "relative" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontSize: "clamp(32px,5vw,48px)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: 16 }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p style={{ fontSize: 17, color: "#64748b" }}>
            Everything you need to know before making a decision.
          </p>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((f, i) => (
            <div key={i} style={{
              background: "rgba(15,23,41,0.8)", backdropFilter: "blur(20px)",
              border: `1px solid ${open === i ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.08)"}`,
              borderRadius: 14, overflow: "hidden", transition: "all 0.25s ease",
            }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: "100%", background: "none", border: "none", cursor: "pointer",
                padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between",
                gap: 16, textAlign: "left",
              }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: open === i ? "#d4af37" : "#f1f5f9", lineHeight: 1.4, transition: "color 0.2s" }}>{f.q}</span>
                <span style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: open === i ? "rgba(212,175,55,0.15)" : "rgba(255,255,255,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "all 0.3s ease",
                  transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  color: open === i ? "#d4af37" : "#64748b",
                }}>
                  <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div style={{ padding: "0 28px 24px" }}>
                  <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
