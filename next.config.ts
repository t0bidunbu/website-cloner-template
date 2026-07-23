import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  distDir: "dist",
  // Ohne dies erzeugt der Export nur flache <route>.html-Dateien statt
  // <route>/index.html; nginx' try_files findet dann bei Trailing-Slash-
  // Aufrufen (z.B. /sponsors/) keine Datei und faellt auf die SPA-Startseite
  // zurueck. Mit trailingSlash:true entsteht <route>/index.html, passend
  // zum bestehenden try_files-Muster $uri/index.html.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
