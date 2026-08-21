import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Temporary stock-photo placeholders for the "spotlight" dish per
    // category (data/menu.ts). Swap for local /public/brand assets once
    // real product photography exists, then remove this.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
