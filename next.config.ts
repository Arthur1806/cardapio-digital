import type { NextConfig } from "next";

// GitHub Pages serves the site under /<repo>; the deploy workflow sets this.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Lets phones on the local network load the dev server (e.g. http://10.182.35.127:3000).
  // Only affects `next dev`; production builds ignore it.
  allowedDevOrigins: ["10.182.35.127", "192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
