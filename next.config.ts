import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  /* dev-only build indicator disabled — keeps screenshots pixel-comparable
     with the reference (production output is unaffected) */
  devIndicators: false,
};

export default nextConfig;
