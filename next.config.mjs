/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Keep resized images on the CDN for 31 days instead of the default 60 seconds.
    minimumCacheTTL: 2678400,
    // Next.js lowers any quality not listed here, so 100 must stay to keep images at full quality.
    qualities: [75, 100],
  },
  // Let browsers reuse videos, animations and icons for a day before checking for a new version.
  async headers() {
    return [
      {
        source: '/:path*.(mp4|webp|gif|png|svg)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
    ];
  },
  // Serve the standalone card game in public/one-more-question at /one-more-question
  async rewrites() {
    return [
      {
        source: '/one-more-question',
        destination: '/one-more-question/index.html',
      },
    ];
  },
};

export default nextConfig;
