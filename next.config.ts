import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  output: 'standalone',
  experimental: {
    useTypeScriptCli: true,
  },
};

export default nextConfig;
