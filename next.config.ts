import type { NextConfig } from "next";

/** Branding work that used to live under /projects (Webdev & Apps). */
const MOVED_TO_BRANDING = ["triton-trading-group", "brisbane-2032", "scot-scoop-news-logo", "aeon"];

/** Branding pages whose address changed. */
const RENAMED: Record<string, string> = { "triton-trading-group": "triton-finance-group" };

const nextConfig: NextConfig = {
  // The birds' files keep their names between builds, so let browsers reuse them
  // for an hour and refresh them quietly after that, instead of re-asking every visit.
  async headers() {
    return [
      {
        source: "/apps/chirpet/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=604800" }],
      },
    ];
  },
  async redirects() {
    return [
      ...MOVED_TO_BRANDING.map((slug) => ({
        source: `/projects/${slug}`,
        destination: `/graphic-design/${RENAMED[slug] ?? slug}`,
        permanent: true,
      })),
      // Triton Trading Group became Triton Finance Group; old links still land.
      ...Object.entries(RENAMED).map(([from, to]) => ({
        source: `/graphic-design/${from}`,
        destination: `/graphic-design/${to}`,
        permanent: true,
      })),
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [384, 640, 750, 828, 1080, 1200],
    imageSizes: [256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.shiyoohashi.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "i-p.rmcdn.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
