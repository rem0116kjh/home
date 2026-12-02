import type { NextConfig } from "next";

const pagesBasePath = process.env.GITHUB_PAGES_BASE_PATH;
const config: NextConfig = {
  devIndicators: false,
  ...(pagesBasePath !== undefined && { basePath: pagesBasePath, output: "export" }),
};
export default config;
