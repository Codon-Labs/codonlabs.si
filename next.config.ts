import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The old Insights page is now the blog
  redirects: async () => [{ source: '/insights', destination: '/blog', permanent: true }],
};

export default nextConfig;
