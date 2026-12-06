import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Losse project- en patternpagina's zijn weg (6 dec 2026); oude links landen
  // op de statuspagina in plaats van een 404.
  async redirects() {
    return [
      { source: "/:lang(nl|en|de|fr)/projects/:slug", destination: "/:lang/projects", permanent: true },
      { source: "/:lang(nl|en|de|fr)/patterns/:slug*", destination: "/:lang/projects", permanent: true },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // GFM enables: tables, strikethrough, autolinks, task-list-items.
    // Plugin specified as string (module path) so Turbopack can
    // serialize it; function references break the loader.
    remarkPlugins: [["remark-gfm"]],
  },
});

export default withMDX(nextConfig);
