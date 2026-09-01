"use client";
import { useState, useEffect } from "react";

export default function LeadCaptureForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [utm, setUtm] = useState({ source: "", campaign: "", medium: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Auto-capture UTM params from the URL on load — no manual wiring needed
  // for ads/campaigns to track correctly against analytics_events.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({
      source: params.get("utm_source") || "",
      campaign: params.get("utm_campaign") || "",
      medium: params.get("utm_medium") || "",
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          utmSource: utm.source || "website",
          utmCampaign: utm.campaign,
          utmMedium: utm.medium,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card-glass" style={{ padding: "40px", textAlign: "center" }}>
        <h3 style={{ fontSize: 22, fontWeight: 800, color: "#d4af37", marginBottom: 10 }}>
          Got it — thank you.
        </h3>
        <p style={{ fontSize: 15, color: "#94a3b8" }}>
          We'll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-glass" style={{ padding: "40px", display: "flex", flexDirection: "column", gap: 16 }}>
      <input
        required
        placeholder="Your name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        style={inputStyle}
      />
      <input
        required
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        style={inputStyle}
      />

      <button type="submit" disabled={status === "loading"} className="btn-cta" style={{ justifyContent: "center", border: "none", cursor: status === "loading" ? "wait" : "pointer" }}>
        {status === "loading" ? "Sending..." : "Get In Touch"}
      </button>

      {status === "error" && (
        <p style={{ fontSize: 13, color: "#f87171", textAlign: "center" }}>
          Something went wrong — please try again, or WhatsApp us directly.
        </p>
      )}
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  background: "rgba(2,8,23,0.6)",
  border: "1px solid rgba(212,175,55,0.15)",
  borderRadius: 8,
  padding: "12px 16px",
  color: "#f1f5f9",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
};
