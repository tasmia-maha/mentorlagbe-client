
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
      source: "/api/tuitions/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/tuitions/:path*`,
    },
    {
      source: "/api/applications/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/applications/:path*`,
    },
    {
      source: "/api/payments/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/payments/:path*`,
    },
    {
      source: "/api/uploads/:path*",
      destination: `${process.env.BACKEND_URL || "http://localhost:5000"}/api/uploads/:path*`,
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
