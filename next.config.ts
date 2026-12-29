import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/vitrine-fr/index.html" }, { source: "/catalogo", destination: "/vitrine-fr/index.html" }, { source: "/localizacao", destination: "/vitrine-fr/index.html" }, { source: "/contato", destination: "/vitrine-fr/index.html" }], afterFiles: [], fallback: [] };
  },
};
export default nextConfig;
