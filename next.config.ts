import type { NextConfig } from 'next';
import { storefrontMediaPattern } from './src/lib/storefront-media';

const config: NextConfig = {
  output: 'standalone',
  basePath: '/shop',
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  serverExternalPackages: ['node:sqlite'],
  images: {
    remotePatterns: [storefrontMediaPattern],
    maximumRedirects: 0,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), geolocation=(self), microphone=()',
          },
        ],
      },
    ];
  },
};

export default config;
