import type { NextConfig } from "next";

const isExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  cacheComponents: !isExport,
  partialPrefetching: !isExport,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output: isExport ? "export" : undefined,
};

export default nextConfig;
