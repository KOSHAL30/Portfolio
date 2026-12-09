import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 100],
  },
  // The old address forwards permanently to the new one, keeping the path.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "koshal-portfolio-seven.vercel.app" }],
        destination: "https://koshal-joshi.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
