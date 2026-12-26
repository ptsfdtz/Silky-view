import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: fileURLToPath(new URL(".", import.meta.url)),
  ...(process.env.STATIC_PREVIEW === "1"
    ? { output: "export", basePath: "/Silky-view", trailingSlash: true }
    : {}),
};

export default nextConfig;
