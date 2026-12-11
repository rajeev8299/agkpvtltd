import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  serverExternalPackages: ["@prisma/client", "prisma", "bcryptjs", "nodemailer"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/investment.html", destination: "/investment", permanent: true },
      { source: "/portfolio.html", destination: "/portfolio", permanent: true },
      { source: "/sustainability.html", destination: "/sustainability", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/ongoing-projects", destination: "/projects/ongoing", permanent: true },
      { source: "/upcoming-projects", destination: "/projects/upcoming", permanent: true },
      { source: "/completed-projects", destination: "/projects/completed", permanent: true },
      { source: "/residential-properties", destination: "/projects/residential", permanent: true },
      { source: "/commercial-properties", destination: "/projects/commercial", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
