import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dashboard", destination: "/seller", permanent: true },
      { source: "/dashboard/:path*", destination: "/seller/:path*", permanent: true },
      { source: "/login", destination: "/seller/login", permanent: true },
      { source: "/register", destination: "/seller/register", permanent: true },
      {
        source: "/forgot-password",
        destination: "/seller/forgot-password",
        permanent: true,
      },
      {
        source: "/reset-password",
        destination: "/seller/reset-password",
        permanent: true,
      },
      { source: "/vender-admin", destination: "/super-admin", permanent: true },
      {
        source: "/vender-admin/:path*",
        destination: "/super-admin/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
