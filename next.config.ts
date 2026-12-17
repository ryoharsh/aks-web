import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.AKS_STATIC
    ? { output: "export", distDir: "dist", images: { unoptimized: true } }
    : {}),
  devIndicators: false,
};

export default nextConfig;
