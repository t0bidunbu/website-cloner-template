import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

// Build timestamp: used as publish/modified date for link previews (LinkedIn Post Inspector).
const BUILD_DATE = new Date().toISOString();
const FIRST_PUBLISHED = "2026-07-23T00:00:00+02:00";

export const metadata: Metadata = {
  metadataBase: new URL("https://t0bi.net"),
  authors: [{ name: "Tobias Laudenklos", url: "https://t0bi.net" }],
  creator: "Tobias Laudenklos",
  title: {
    default: "Tobias Laudenklos – Developer & Administrator",
    template: "%s – Tobias Laudenklos",
  },
  description:
    "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/seo/favicon.ico", sizes: "32x32" },
    ],
  },
  manifest: "/seo/manifest.webmanifest",
  openGraph: {
    title: "Tobias Laudenklos – Developer & Administrator",
    description:
      "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
    url: "https://t0bi.net",
    siteName: "t0bi.net",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "t0bi.net – Tobias Laudenklos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tobias Laudenklos – Developer & Administrator",
    description:
      "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
    creator: "@LaudeTobi",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexSerif.variable} dark h-full antialiased [--font-sans:var(--font-geist-sans)] [--font-mono:var(--font-geist-mono)]`}
      suppressHydrationWarning
    >
      <head>
        {/* LinkedIn reads name="author" and og:publish_date; article:* for other crawlers */}
        <meta name="publish_date" property="og:publish_date" content={BUILD_DATE} />
        <meta property="article:author" content="Tobias Laudenklos" />
        <meta property="article:published_time" content={FIRST_PUBLISHED} />
        <meta property="article:modified_time" content={BUILD_DATE} />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;var c=document.documentElement.classList;c.toggle('dark',d);c.toggle('light',!d);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://t0bi.net/#person",
                  name: "Tobias Laudenklos",
                  alternateName: "t0bi",
                  url: "https://t0bi.net/",
                  jobTitle: ["Developer", "Administrator"],
                  description:
                    "Tobias Laudenklos (t0bi) ist Developer und Administrator mit 25 Jahren Erfahrung in der IT. Er baut Websites, Multiplayer-Games und KI-Tools und betreibt seine eigene Server-Infrastruktur.",
                  sameAs: [
                    "https://github.com/t0bidunbu",
                    "https://x.com/LaudeTobi",
                    "https://sdroid.de",
                    "https://bibabook.de",
                    "https://board.t0bi.net",
                    "https://icon.t0bi.net",
                    "https://meditation.t0bi.net",
                    "https://sim.t0bi.net",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://t0bi.net/#website",
                  url: "https://t0bi.net/",
                  name: "t0bi.net",
                  description:
                    "Tobias Laudenklos — Developer, Administrator. Websites, Games, KI-Tools.",
                  publisher: { "@id": "https://t0bi.net/#person" },
                  inLanguage: "de",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
