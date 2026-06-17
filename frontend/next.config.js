/** @type {import('next').NextConfig} */
const isFirebaseExport = process.env.FIREBASE_STATIC_EXPORT === 'true';
const isGithubPagesExport = process.env.GITHUB_PAGES === 'true';
const isStaticExport = isFirebaseExport || isGithubPagesExport;
const githubPagesBasePath = isGithubPagesExport ? '/foodbridge-ai' : '';

const nextConfig = {
  reactStrictMode: true,
  ...(isStaticExport
    ? {
        output: 'export',
        trailingSlash: true,
      }
    : {}),
  ...(githubPagesBasePath
    ? {
        basePath: githubPagesBasePath,
        assetPrefix: `${githubPagesBasePath}/`,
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
    unoptimized: isStaticExport,
  },
};

module.exports = nextConfig;
