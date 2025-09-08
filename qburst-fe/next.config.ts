import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Since we are using SSG, image optimisation should be disabled
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "amazing-dawn-5fad416d5d.media.strapiapp.com",
        port: "",
        pathname: "/**",
        search: ""
      }
    ]
  }
};

export default nextConfig;
