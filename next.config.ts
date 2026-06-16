import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // All images served from /public — no remote image domains required
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
