import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/caveat/latin-600.css";
import { pageMeta } from "../lib/meta";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sandbox.aiss.studio"),
  applicationName: "AISS Sandbox",
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  formatDetection: { telephone: false },
  ...pageMeta({
    path: "",
    title: "AISS Sandbox | Try our AI tools with made-up data",
    description: "The real tools we run AISS on, filled with made-up data. Press everything.",
    share: "Already built. Try any of it",
  }),
};

export const viewport: Viewport = { themeColor: "#0B1524" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
