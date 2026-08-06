This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #020817;
  --cyan: #00d4ff;
  --purple: #7c3aed;
  --card: #0f1729;
  --text: #f1f5f9;
  --muted: #64748b;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #020817; }
::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: #00d4ff; }
::selection { background: rgba(0,212,255,0.25); }

.gradient-text {
  background: linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.gradient-text-gold {
  background: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.grid-bg {
  background-image:
    linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
  background-size: 50px 50px;
}
.card-glass {
  background: rgba(15,23,41,0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0,212,255,0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
}
.card-glass:hover {
  border-color: rgba(0,212,255,0.3);
  box-shadow: 0 8px 40px rgba(0,212,255,0.07);
  transform: translateY(-4px);
}
.neon-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, #00d4ff, #7c3aed, transparent);
}
.btn-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #00d4ff, #0099cc);
  color: #020817;
  font-weight: 800;
  padding: 16px 36px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 16px;
  letter-spacing: 0.02em;
  box-shadow: 0 0 30px rgba(0,212,255,0.35);
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  white-space: nowrap;
}
.btn-cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 45px rgba(0,212,255,0.5);
}
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #00d4ff;
  font-weight: 600;
  padding: 16px 32px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 16px;
  border: 1px solid rgba(0,212,255,0.35);
  transition: all 0.3s ease;
  white-space: nowrap;
}
.btn-ghost:hover {
  background: rgba(0,212,255,0.08);
  border-color: #00d4ff;
  transform: translateY(-2px);
}

@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
@keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.5)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
@keyframes spin { to{transform:rotate(360deg)} }

.float { animation: float 7s ease-in-out infinite; }
.float-slow { animation: float 10s ease-in-out infinite reverse; }
.pulse-dot { animation: pulseDot 2s ease-in-out infinite; }
.cursor { animation: blink 1s step-end infinite; }
.fade-up { animation: fadeUp 0.8s ease forwards; }

.shimmer-bg {
  background: linear-gradient(90deg, transparent, rgba(0,212,255,0.08), transparent);
  background-size: 200% 100%;
  animation: shimmer 2.5s infinite;
}

@media (max-width: 768px) {
  .desktop-only { display: none !important; }
  .mobile-only { display: flex !important; }
}
@media (min-width: 769px) {
  .mobile-only { display: none !important; }
}// lib/db.ts
//
// Uses @neondatabase/serverless instead of the standard `pg` package —
// it connects over HTTP/WebSocket, which works reliably in Vercel's
// serverless functions (raw TCP connections from `pg` can exhaust Neon's
// connection limit under serverless's concurrent-invocation model).
//
// npm install @neondatabase/serverless
//
// Set DATABASE_URL in Vercel's Environment Variables (Project Settings >
// Environment Variables) — same connection string Polsia's backend uses,
// so this reads/writes the exact same database, not a separate one.

import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DATABASE_URL!);
// app/api/leads/route.ts
//
// SCHEMA ASSUMPTION — confirm once you have DB access:
// This assumes a `leads` table with columns: id, name, email, phone,
// message, source, status, created_at. This matches what's implied by
// Polsia's dashboard ("Leads in Pipeline: 10") but I haven't seen the
// actual table definition. Once you can run a query, check with:
//
//   SELECT column_name, data_type FROM information_schema.columns
//   WHERE table_name = 'leads';
//
// If column names differ, adjust the query below to match — the rest of
// this file (validation, admin auth) doesn't need to change.

import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

// POST /api/leads — public, called from the site's lead capture form
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || (!email && !phone)) {
      return NextResponse.json(
        { error: "name and at least one of email/phone are required" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO leads (name, email, phone, message, source, status, created_at)
      VALUES (${name}, ${email ?? null}, ${phone ?? null}, ${message ?? null}, 'website', 'new', NOW())
      RETURNING id
    `;

    return NextResponse.json({ id: result[0]?.id, success: true }, { status: 201 });
  } catch (err) {
    console.error("lead capture failed", err);
    return NextResponse.json({ error: "submission failed" }, { status: 500 });
  }
}

// GET /api/leads — protected, used by the admin page
export async function GET(req: NextRequest) {
  const providedSecret = req.headers.get("x-admin-secret");
  if (providedSecret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const leads = await sql`
      SELECT id, name, email, phone, message, source, status, created_at
      FROM leads
      ORDER BY created_at DESC
      LIMIT 200
    `;
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("fetching leads failed", err);
    return NextResponse.json({ error: "could not load leads" }, { status: 500 });
  }
}
"use client";
import { useState } from "react";

export default function LeadCaptureForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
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
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        style={inputStyle}
      />
      <input
        type="tel"
        placeholder="WhatsApp / Phone"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })}
        style={inputStyle}
      />
      <textarea
        placeholder="Anything you'd like us to know?"
        value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })}
        rows={3}
        style={{ ...inputStyle, resize: "vertical" as const }}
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

