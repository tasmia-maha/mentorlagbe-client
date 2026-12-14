
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  async rewrites() {
  return [
    {
      source: "/api/auth/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/auth/:path*`,
    },
    {
      source: "/api/users/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/users/:path*`,
    },
    {
      source: "/api/tuitions/admin/pending",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/tuitions/admin/pending`,
    },
    {
      source: "/api/payments/admin/all",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/payments/admin/all`,
    },
  ];
},

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
    ],
  },
};

export default nextConfig;
