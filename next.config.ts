import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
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
