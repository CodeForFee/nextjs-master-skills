// next.config.ts — Next.js configuration
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable React strict mode
  reactStrictMode: true,

  // Enable Cache Components (Next.js 16+)
  cacheComponents: true,

  // Enable experimental features
  experimental: {
    // taint: true, // Enable taint APIs for preventing data exposure
    optimizePackageImports: [
      '@phosphor-icons/react',
      'react-icons',
      'lodash',
    ],
  },

  // Image optimization — allow external images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.example.com',
      },
    ],
  },
}

export default nextConfig
