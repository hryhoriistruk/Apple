/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  async rewrites() {
    const djangoUrl = process.env.DJANGO_URL || "http://localhost:8000";
    return [
      { source: "/api/ai/:path*/", destination: `${djangoUrl}/api/ai/:path*/` },
      { source: "/api/ai/:path*", destination: `${djangoUrl}/api/ai/:path*` },
    ];
  },
};
export default nextConfig;