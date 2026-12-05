/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      { source: "/tools", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
