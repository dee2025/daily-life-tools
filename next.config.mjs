/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      { source: "/tools", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
