import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/downloads/ginamu-price-list.pdf", destination: "/treatments", permanent: false }];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "d2ol7oe51mr4n9.cloudfront.net" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
