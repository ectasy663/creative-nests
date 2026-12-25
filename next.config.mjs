/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Allow external image hosts used in project data
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'thisismagma.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lovable.dev',
        pathname: '/**',
      },
    ],
    // Modern formats for browsers that support them
    formats: ['image/avif', 'image/webp'],
    // Device sizes for responsive srcset
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          // Dynamic IndexNow verification file: /<INDEXNOW_KEY>.txt -> /api/indexnow-key?key=<INDEXNOW_KEY>
          source: '/:key([A-Za-z0-9-]{16,128}).txt',
          destination: '/api/indexnow-key?key=:key',
        },
      ],
    }
  },
}

export default nextConfig
