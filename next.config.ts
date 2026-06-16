import type { NextConfig } from "next";
import path from "path";

const srcDir = path.join(__dirname, "src");

const nextConfig: NextConfig = {
  // Parent folder has another package-lock.json; pin Turbopack root to this app.
  turbopack: {
    root: path.join(__dirname),
  },
  // Serve /public images directly — avoids dev optimizer issues and ad-blocker blocks.
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": srcDir,
    };
    return config;
  },
};

export default nextConfig;
