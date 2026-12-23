import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const previewHost = process.env.CODEX_PREVIEW_HOST;

  return {
    output: "export",
    basePath: phase === PHASE_DEVELOPMENT_SERVER ? "" : "/smaylik-academy-demo",
    trailingSlash: true,
    images: { unoptimized: true },
    ...(previewHost ? { allowedDevOrigins: [previewHost, "127.0.0.1"] } : {}),
    devIndicators: false,
    agentRules: false,
    experimental: { agentUpgrade: false },
  };
}
