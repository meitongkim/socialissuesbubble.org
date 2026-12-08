import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Artwork is versioned by file name: cache it for a year.
      { source: '/img/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  async redirects() {
    return [
      // www ↔ apex is handled in Vercel → Settings → Domains (doing it here too can cause a redirect loop).
      // Friendlier aliases for pages whose URL kept its old prototype name.
      { source: '/chapters', destination: '/chapters-start', permanent: false },
      { source: '/articles', destination: '/perspectives', permanent: false },
      // Contributor pages use first names only (Dec 2026).
      { source: '/contributors/mei-tong-k', destination: '/team/mei-tong', permanent: true },
      // The team page moved from /contributors to /team (Dec 2026).
      { source: '/contributors', destination: '/team', permanent: true },
      { source: '/contributors/:slug', destination: '/team/:slug', permanent: true },
    ];
  },
};

export default nextConfig;
