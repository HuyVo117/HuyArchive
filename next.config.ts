import type { NextConfig } from "next";

const sections = ["about", "projects", "skills", "timeline", "lab", "blog", "gaming", "gallery", "contact"];

const config: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [90] },
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/", destination: "/vi", permanent: false },
      ...sections.map((section) => ({ source: `/${section}`, destination: `/vi/${section}`, permanent: false })),
      ...["projects", "lab", "blog"].map((section) => ({ source: `/${section}/:slug`, destination: `/vi/${section}/:slug`, permanent: false })),
    ];
  },
};
export default config;
