import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['https', 'instagram-api.softclub.tj'], // Укажите домены, с которых будут загружаться изображения
  },
};

export default nextConfig;
