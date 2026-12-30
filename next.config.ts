import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const TEST_HOST = "notime-site-amber.vercel.app";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  headers: async () => [
    {
      source: "/:path*",
      has: [
        {
          type: "host",
          value: TEST_HOST,
        },
      ],
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex",
        },
      ],
    },
  ],
};

export default createNextIntlPlugin("./src/i18n/request.ts")(
  nextConfig
);