import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One-page site: every other address opens the matching homepage section.
  // Remove this block to bring the inner pages back.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/products/:slug*", destination: "/#products", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/:path((?!_next|_vercel|img/|.*\\.).+)", destination: "/", permanent: false },
    ];
  },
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
