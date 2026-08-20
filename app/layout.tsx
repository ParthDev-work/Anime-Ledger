import type { Metadata } from "next";
import "./globals.css";
import { mincho, gothic, mono } from "./fonts";
import { SITE } from "@/components/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Resolve the canonical site URL for OG/metadata. Prefers an explicit
 * NEXT_PUBLIC_SITE_URL, then Vercel's auto-injected VERCEL_URL, then localhost.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} ／ ${SITE.tagline}`,
    template: `%s ／ ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} ／ ${SITE.tagline}`,
    description: SITE.description,
    locale: "ja_JP",
    type: "website",
    siteName: SITE.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${mincho.variable} ${gothic.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-paper font-gothic text-ink">
        {/* Fixed paper-grain / halftone overlay */}
        <div className="paper-grain" aria-hidden="true" />
        <div className="relative min-h-screen">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
