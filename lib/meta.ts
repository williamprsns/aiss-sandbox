import type { Metadata } from "next";

const HOME = "https://sandbox.aiss.studio/";
// Messaging apps keep a copy of the picture, so give it a new name whenever it changes.
const PICTURE = { url: `${HOME}share-2026-12.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: "The AISS sandbox. Already built. Try any of it." };

/** Tags for one page: `title` is for search results and the browser tab, `share` for link previews. */
export function pageMeta(p: { path: string; title: string; description: string; share: string; hide?: boolean }): Metadata {
  const url = HOME + p.path;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    robots: p.hide ? { index: false, follow: true } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", siteName: "AISS Sandbox", locale: "en_GB", url, title: p.share, description: p.description, images: [PICTURE] },
    twitter: { card: "summary_large_image", title: p.share, description: p.description, images: [{ url: PICTURE.url, alt: PICTURE.alt }] },
  };
}
