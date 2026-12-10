import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Hide the "N" development badge (dev server only; it never appears on the live site).
  devIndicators: false,
  experimental: {
    // Only validate routes that opt in with `export const instant`, so dev shows no rendering-advice badges.
    instantInsights: { validationLevel: "manual-warning" },
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
