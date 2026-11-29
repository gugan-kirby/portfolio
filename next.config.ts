import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: Cloudflare Workers serves the files in out/ (see wrangler.jsonc)
  output: "export",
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
