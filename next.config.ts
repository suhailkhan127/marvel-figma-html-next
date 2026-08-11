import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The design uses plain <img> tags pointing at /images/*. Disable the Image
  // Optimization layer so those paths render untouched.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
