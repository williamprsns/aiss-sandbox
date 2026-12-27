import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/caveat/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sandbox.aiss.studio"),
  alternates: { canonical: "./" },
  title: "AISS Sandbox",
  description: "Working demos of the tools AISS builds. Try them with made-up data.",
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0B1524" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
