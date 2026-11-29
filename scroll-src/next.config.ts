import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export (out/). Published as the "scroll" style of the portfolio rotator, so the
  // production build runs with NEXT_PUBLIC_BASE_PATH=/scroll (see README).
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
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
