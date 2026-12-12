import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Matches the Output Directory left configured in Vercel's project
  // settings from the previous Vite-based deployment.
  distDir: "dist/public",
  cacheComponents: true,
  partialPrefetching: true,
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
