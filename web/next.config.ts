import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // The site and the admin have separate root layouts, so the 404 page lives in app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    localPatterns: [
      { pathname: "/images/**", search: "" },
      // Media uploaded during local development.
      { pathname: "/api/media/file/**", search: "" },
    ],
    // Media uploaded in production.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig);
