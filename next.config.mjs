/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Включить статический экспорт
  reactStrictMode: true,
  images: {
    unoptimized: true, // Обязательно: статический экспорт не поддерживает серверную оптимизацию изображений
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
        pathname: "/api/v1/request",
      },
      {
        protocol: "https",
        hostname: "api.хантим.рф",
        pathname: "/api/v1/request",
      },
    ],
  },
};

export default nextConfig;