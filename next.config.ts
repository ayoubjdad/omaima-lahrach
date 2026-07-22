import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep builds rooted here (avoids a parent-folder lockfile)
    root: process.cwd(),
  },
};

export default nextConfig;
