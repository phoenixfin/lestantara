import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs statis untuk GitHub Pages: hasil build ada di folder `out`.
  output: "export",
  // /en menjadi en/index.html; tanpa ini folder en/ bisa menutupi en.html di GitHub Pages.
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
