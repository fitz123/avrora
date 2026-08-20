import type { NextConfig } from "next";

const isGitHubPagesPreview = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGitHubPagesPreview
    ? {
        basePath: "/avrora",
        images: { unoptimized: true },
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
