/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  reactStrictMode: true,
  typedRoutes: true,
  logging: {
    browserToTerminal: true,
    serverFunctions: true,
  },
};

export default nextConfig;
