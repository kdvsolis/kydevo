import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work/splitwell", destination: "/work/ppa-tetris", permanent: true },
    ];
  },
};

export default nextConfig;
