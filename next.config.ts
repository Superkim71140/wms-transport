import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false, // Disabled to prevent Dev Server memory leaks
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 390, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [25, 50, 75, 78, 80, 82, 90, 100], // ADDED THIS to fix warnings
    minimumCacheTTL: 604800,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // Legacy alias safety: /areas/om-noi has never had its own page (it 404s live).
  // Permanently point it at the canonical Om Noi page so external links never hit a 404.
  async redirects() {
    return [
      {
        source: "/areas/om-noi",
        destination: "/areas/krathumbaen-omnoi/om-noi",
        permanent: true,
      },
      // Consolidate seasonal motorcycle rate matrix into canonical motorcycle pillar (308 permanent)
      {
        source: "/pricing/motorcycle-2026",
        destination: "/pricing/motorcycle-transport",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
