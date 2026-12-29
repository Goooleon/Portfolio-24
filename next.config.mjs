/** @type {import('next').NextConfig} */
const nextConfig = {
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
