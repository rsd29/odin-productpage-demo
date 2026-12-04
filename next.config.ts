import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The single product pages became one page per size; their old URLs go to the collections.
  async redirects() {
    return [
      { source: "/products/niseko-ice-bath", destination: "/collections/cedar-ice-baths", permanent: false },
      { source: "/products/purelight-infrared-sauna", destination: "/collections/infrared-saunas", permanent: false },
      { source: "/collections/full-spectrum-saunas", destination: "/collections/infrared-saunas", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
