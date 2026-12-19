import type { NextConfig } from "next";

/**
 * Fully static export: every page is pre-rendered HTML. There is no server,
 * database, API route, form handler, cookie or analytics script.
 * Security headers for the deployed site are set in vercel.json, because
 * Next.js `headers()` does not apply to a static export.
 */
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
