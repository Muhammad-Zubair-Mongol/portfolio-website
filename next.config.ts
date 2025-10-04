import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // Static export for Firebase Spark plan (no Cloud Functions)
  output: 'export',
  
  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // Production optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Skip build-time validation for dynamic routes
  // They will be handled client-side
  skipTrailingSlashRedirect: true,
};

export default nextConfig;