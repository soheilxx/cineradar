import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Vercel's adapter packages its own output; standalone is for containers.
  output: process.env.VERCEL === '1' ? undefined : 'standalone',
  // Middleware preserves catalog slashes and short editorial URLs separately.
  // Global trailingSlash also rewrites canonical metadata, so leave it disabled.
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  // Keep canonical, robots and hreflang in the initial head for every crawler.
  // Googlebot and Google's inspection tool otherwise receive different markup.
  // Content Suspense boundaries can still stream after metadata is resolved.
  htmlLimitedBots: /.*/,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/sitemap-:artifact([a-z0-9-]+).xml',
          destination: '/sitemaps/artifact?file=:artifact',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
