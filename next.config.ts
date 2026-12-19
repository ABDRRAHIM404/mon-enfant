import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    minimumCacheTTL: 86400,
    localPatterns: [
      { pathname: "/brand/**", search: "" },
      { pathname: "/dashboard-art/**", search: "" },
      { pathname: "/_next/static/media/**", search: "" },
    ],
  },
  async headers() {
    return [
      {
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/dashboard-art/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/share/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
  experimental: {
    // Private in-memory router cache only: revisits within 30s render at
    // once, then revalidate. Nothing is persisted or shared; server actions
    // revalidatePath on mutation and logout hard-reloads to wipe memory.
    staleTimes: { dynamic: 30, static: 300 },
    // Prefetch dynamic routes fully on hover/touch intent.
    dynamicOnHover: true,
    serverActions: {
      // 4 MiB evidence plus 256 KiB form overhead, below the 4.5 MB platform cap.
      bodySizeLimit: 4352 * 1024,
    },
  },
};
export default nextConfig;
