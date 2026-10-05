import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
];

const nextConfig: NextConfig = {
  // Allow accessing the Next.js dev server and its assets from mobile devices and tunnels
  allowedDevOrigins: [
    "*.devtunnels.ms",
    "**.devtunnels.ms",
    "*.inc1.devtunnels.ms",
    "*.*.*.*",
    "*.local",
    "*.lan",
    "localhost",
    "127.0.0.1",
  ],
  poweredByHeader: false,
  // Dev-only "N" route indicator overlaps the mobile action bar; build errors still show.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // Admin image uploads (up to 8 MB each) are sent through server actions.
    serverActions: {
      bodySizeLimit: "10mb",
      allowedOrigins: [
        "localhost:3000",
        "localhost:3001",
        "localhost:3002",
        "localhost",
        "127.0.0.1:3000",
        "127.0.0.1:3001",
        "127.0.0.1",
        "*.devtunnels.ms",
        "**.devtunnels.ms",
        "*.inc1.devtunnels.ms",
        "*.*.*.*",
        "*.local",
        "*.lan",
      ],
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};

export default nextConfig;
