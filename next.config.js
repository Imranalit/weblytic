/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {cpus: 3}, output: 'export',
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
