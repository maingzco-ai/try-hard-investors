const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@heyputer/puter.js'],
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    domains: ['logo.clearbit.com', 'api.microlink.io'],
  },
}

export default nextConfig