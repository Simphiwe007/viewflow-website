"use client";
const CALENDLY = "https://calendly.com/viewflow-system/30min";

export default function Footer() {
  return (
    <footer style={{
      background: "rgba(2,5,14,0.95)", borderTop: "1px solid rgba(212,175,55,0.08)",
      padding: "60px 0 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 40, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, background: "linear-gradient(135deg,#d4af37,#a67c00)",
                borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: 17, color: "#020817",
              }}>V</div>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
                ViewFlow <span style={{ color: "#d4af37" }}>Systems</span>
              </span>
            </div>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, marginBottom: 20, maxWidth: 240 }}>
              AI-powered lead-to-appointment automation for South African real estate agents.
            </p>
            <a href="mailto:ViewFlow-System@outlook.com" style={{ fontSize: 13, color: "#334155", textDecoration: "none" }}>
              ViewFlow-System@outlook.com
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Services</h4>
            {["Lead Qualification", "Follow-Up Automation", "Appointment Booking", "Pipeline Dashboard", "Lead Source Tracking"].map(item => (
              <div key={item} style={{ marginBottom: 10 }}>
                <span style={{ fontSize: 14, color: "#475569" }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Company</h4>
            {[
              { label: "How It Works", href: "#how-it-works" },
              { label: "Results", href: "#results" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 10 }}>
                <a href={item.href} style={{ fontSize: 14, color: "#475569", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#d4af37"}
                  onMouseLeave={e => e.currentTarget.style.color = "#475569"}
                >{item.label}</a>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Get Started</h4>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, marginBottom: 20 }}>
              Book a free 30-minute audit and see exactly how many viewings you're losing.
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-block", background: "linear-gradient(135deg,#d4af37,#a67c00)",
              color: "#020817", fontWeight: 800, padding: "12px 24px",
              borderRadius: 8, textDecoration: "none", fontSize: 14,
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform = ""}
            >Book Free Audit →</a>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex", flexWrap: "wrap", alignItems: "center",
          justifyContent: "space-between", gap: 16,
        }}>
          <p style={{ fontSize: 13, color: "#334155" }}>© 2026 ViewFlow Systems. All rights reserved.</p>
          <p style={{ fontSize: 13, color: "#334155" }}>
            <a href="https://viewflow-system.com" style={{ color: "#334155", textDecoration: "none" }}>viewflow-system.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
