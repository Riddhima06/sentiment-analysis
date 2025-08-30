/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Removed invalid experimental key 'appDir' to fix warning
  // experimental: {
  //   appDir: true,
  // },
};

module.exports = nextConfig;
