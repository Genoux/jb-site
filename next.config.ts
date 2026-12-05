import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const STORAGE_BUCKET_URL = process.env.STORAGE_BUCKET_URL;
if (!STORAGE_BUCKET_URL) throw new Error("STORAGE_BUCKET_URL is not set: next/image has to allow the media bucket.");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      new URL(`${STORAGE_BUCKET_URL}/**`),
    ],
  },
  // Next 16 blocks dev assets for non-localhost origins; this lets phones on the tailnet hydrate the page.
  // `*` matches a single label; tailnet hosts have two (machine.tailnet.ts.net).
  allowedDevOrigins: ["**.ts.net"],
  devIndicators: {
    position: "bottom-right",
  },
  turbopack: {
    root: __dirname,
  },
};

export default withNextIntl(nextConfig);
