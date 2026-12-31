
const api = (
  process.env.API_URL ||
  "https://bechedaw-server-three-chi.vercel.app"
).replace(/\/+$/, "");

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${api}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
