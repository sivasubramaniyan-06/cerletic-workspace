/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable React strict mode for development
    reactStrictMode: true,

    // Allow images from external domains (if needed)
    images: {
        domains: [],
    },

    // Environment variables available on client
    env: {
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    },
};

module.exports = nextConfig;
