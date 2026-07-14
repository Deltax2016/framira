import type { NextConfig } from "next";
import path from "node:path";

// Pin the project root to this folder. Without it, Turbopack walks up and
// finds an unrelated package-lock.json in the home directory, treats that as
// the workspace root, and pulls in a second (older) copy of Next — which
// corrupts the RSC client manifest.
const projectRoot = path.join(__dirname);

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  // hide the Next.js dev indicator badge (dev-only; never shows in prod)
  devIndicators: false,
};

export default nextConfig;
