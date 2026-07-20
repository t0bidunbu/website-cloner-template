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

export const metadata: Metadata = {
  metadataBase: new URL("https://t0bi.net"),
  title: {
    default: "t0bi dunbu – Design Engineer",
    template: "%s – t0bi dunbu",
  },
  description:
    "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
  icons: {
    icon: [
      { url: "/portfolio/seo/favicon.ico", sizes: "32x32" },
    ],
  },
  manifest: "/portfolio/seo/manifest.webmanifest",
  openGraph: {
    title: "t0bi dunbu – Design Engineer",
    description:
      "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
    url: "https://t0bi.net",
    siteName: "t0bi dunbu",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "t0bi dunbu – Design Engineer",
    description:
      "Tobias Laudenklos, 25 Jahre Erfahrung in diversen Bereichen der IT. Entwickler von t0bi.net, yakreiter.net, bibabook.de, sDROID.de und des Yakreiter AI Terminals.",
    creator: "@LaudeTobi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexSerif.variable} dark h-full antialiased [--font-sans:var(--font-geist-sans)] [--font-mono:var(--font-geist-mono)]`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;var c=document.documentElement.classList;c.toggle('dark',d);c.toggle('light',!d);}catch(e){}})();`,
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
