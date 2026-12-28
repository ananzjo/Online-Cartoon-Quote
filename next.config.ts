import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/Online-Cartoon-Quote" : "";

const nextConfig: NextConfig = {
  ...(githubPages
    ? { output: "export", basePath, trailingSlash: true }
    : { cacheComponents: true, partialPrefetching: true }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_GITHUB_PAGES: String(githubPages),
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
