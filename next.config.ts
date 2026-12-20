import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Insights and Blog are now part of Research
  redirects: async () => ['/insights', '/blog'].map((source) => ({ source, destination: '/research', permanent: true })),
};

export default nextConfig;
