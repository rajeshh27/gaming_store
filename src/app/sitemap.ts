import type { MetadataRoute } from "next";
import { games } from "@/lib/data";

// Set NEXT_PUBLIC_SITE_URL at deploy time; the live domain is the default.
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.karthiplayzone.in";
const pages = ["", "/games", "/pricing", "/stations", "/tournaments", "/ranks", "/parties", "/services", "/about", "/faq", "/contact", "/book", "/terms", "/privacy", "/refunds"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...games.map((g) => ({ url: `${base}/games/${g.id}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
