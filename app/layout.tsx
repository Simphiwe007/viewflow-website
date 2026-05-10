import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ViewFlow Systems — Real Estate Lead-to-Appointment Automation",
  description:
    "We turn inconsistent real estate leads into qualified property viewing appointments through AI automation, smart follow-up, and structured pipeline systems — exclusively for South African agents.",
  keywords: ["real estate lead generation", "property viewings", "real estate automation", "South Africa", "ViewFlow Systems"],
  metadataBase: new URL("https://viewflow-system.com"),
  openGraph: {
    title: "ViewFlow Systems — Stop Chasing. Start Closing.",
    description: "AI-powered lead-to-appointment automation for South African real estate agents.",
    url: "https://viewflow-system.com",
    siteName: "ViewFlow Systems",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ViewFlow Systems",
    description: "AI-powered lead-to-appointment automation for real estate agents.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#020817" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
