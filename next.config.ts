import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/beuna-vista-preview',
  assetPrefix: '/beuna-vista-preview/',
  images: { unoptimized: true },
};

export default nextConfig;
