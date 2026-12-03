import { existsSync } from "node:fs";

const pagesBuild = process.env.GITHUB_PAGES_BUILD === "true";

if (pagesBuild && existsSync(new URL("./public/photos/camera_backup", import.meta.url))) {
  throw new Error("Build GitHub Pages from a clean checkout without public/photos/camera_backup.");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(pagesBuild && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
    trailingSlash: true,
    images: { unoptimized: true }
  })
};

export default nextConfig;
