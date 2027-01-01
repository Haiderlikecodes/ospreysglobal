import type { NextConfig } from "next";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  ...(isGitHubActions ? { output: "export" as const } : {}),
  basePath: isGitHubActions ? "/ospreysglobal" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubActions ? "/ospreysglobal" : "",
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: !isGitHubActions,
  partialPrefetching: !isGitHubActions,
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
