import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/soins/couronnes-dentaires",
        destination: "/soins/couronnes-et-bridges",
        permanent: true,
      },
    ];
  },
  turbopack: {
    // Keep builds rooted here (avoids a parent-folder lockfile)
    root: process.cwd(),
  },
};

export default nextConfig;
