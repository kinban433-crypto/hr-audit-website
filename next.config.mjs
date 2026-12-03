/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // One canonical URL per page — no /page/ vs /page duplicates.
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;
