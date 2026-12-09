import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Static export so the storefront can be hosted on GitHub Pages.
  // All commerce state (cart, orders, accounts) is client-side already.
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  agentRules: false,
};

export default nextConfig;
