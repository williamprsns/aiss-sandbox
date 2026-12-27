import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "inbox/", "invoices/", "ops/", "vault/"].map((p) => ({ url: `https://sandbox.aiss.studio/${p}` }));
}
