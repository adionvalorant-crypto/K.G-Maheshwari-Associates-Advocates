/** @type {import('next').NextConfig} */
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  ...(isGitHubActions
    ? {
        basePath: "/K.G-Maheshwari-Associates-Advocates",
        assetPrefix: "/K.G-Maheshwari-Associates-Advocates/"
      }
    : {})
};

export default nextConfig;
