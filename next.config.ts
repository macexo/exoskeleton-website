import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Prefer WebP over AVIF: Next.js scales AVIF quality by 50/80 at effort 3,
    // which visibly softens faces and fine hardware detail on photography.
    formats: ["image/webp"],
    qualities: [75, 85, 90, 95],
  },
  async redirects() {
    // The three /recruiting/<subteam> pages duplicated /design/<subteam>
    // verbatim. They were consolidated, so keep the old URLs working.
    return [
      { source: "/recruiting/electrical", destination: "/design/electrical", permanent: true },
      { source: "/recruiting/mechanical", destination: "/design/mechanical", permanent: true },
      { source: "/recruiting/software", destination: "/design/software", permanent: true },
      { source: "/recruiting/business", destination: "/recruiting", permanent: true },
      { source: "/ace", destination: "/ace2026", permanent: true },
    ];
  },
};

export default nextConfig;
