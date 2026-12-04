import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      // Removed thin post, merged into the "how it fits together" guide.
      { source: "/blog/modules-follow-the-company", destination: "/learn/how-mytaskly-fits-together", permanent: true },
    ];
  },
};

export default nextConfig;
