/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  devIndicators: false,
  allowedDevOrigins: ['192.168.40.101', 'localhost'],
  output: 'export'
};

export default nextConfig;
