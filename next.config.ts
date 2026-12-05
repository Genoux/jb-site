import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { mediaBucketUrl } from "./lib/site";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const STORAGE_ENDPOINT = process.env.AWS_ENDPOINT_URL_S3;
if (!STORAGE_ENDPOINT) throw new Error("AWS_ENDPOINT_URL_S3 is not set: next/image has to allow the media bucket.");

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
      new URL(`${mediaBucketUrl(STORAGE_ENDPOINT)}/**`),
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
