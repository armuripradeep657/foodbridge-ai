/** @type {import('next').NextConfig} */
const isFirebaseExport = process.env.FIREBASE_STATIC_EXPORT === 'true';

const nextConfig = {
  reactStrictMode: true,
  ...(isFirebaseExport
    ? {
        output: 'export',
        trailingSlash: true,
      }
    : {}),
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['res.cloudinary.com', 'images.unsplash.com', 'lh3.googleusercontent.com'],
    unoptimized: isFirebaseExport,
  },
};

module.exports = nextConfig;
