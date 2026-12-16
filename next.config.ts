import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {
  async redirects() {
    // The Rosh Hashanah / Tishrei campaign page was removed 2026-10-09. Old
    // links (already sent out, bookmarked, indexed) land on the regular donate
    // page rather than a 404. Next matches these case-insensitively, so
    // /Tishrei, /TISHREI etc. are covered too.
    return [
      { source: "/tishrei", destination: "/donate", permanent: false },
      { source: "/RoshHashanah", destination: "/donate", permanent: false },
      // The merchant funding page was taken down; old links go to the donate page.
      { source: "/merchant-funding/:path*", destination: "/donate", permanent: false },
    ];
  },
};

export default withBotId(nextConfig);
