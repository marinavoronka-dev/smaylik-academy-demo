import type { NextConfig } from "next";

const previewHost = process.env.CODEX_PREVIEW_HOST;

const nextConfig: NextConfig = {
  ...(previewHost ? { allowedDevOrigins: [previewHost, "127.0.0.1"] } : {}),
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
