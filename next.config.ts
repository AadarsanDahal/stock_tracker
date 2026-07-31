import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['localhost', '192.168.1.5', 'my-local-domain.dev', '*.local-origin.dev'],
};


export default nextConfig;
