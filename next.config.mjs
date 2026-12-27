// Kept in sync with next.config.ts for tooling that resolves the MJS entrypoint.
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'placehold.co', pathname: '/**' }],
  },
};

export default nextConfig;
