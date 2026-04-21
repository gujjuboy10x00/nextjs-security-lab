import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Intentionally permissive for security testing
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Missing security headers — test for their absence
          { key: "X-Lab", value: "nextjs-security-test" },
        ],
      },
    ];
  },
};

export default nextConfig;
