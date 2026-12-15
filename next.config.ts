import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin({
  experimental: {
    // Generates messages/en.d.json.ts for typed message arguments (decision 01).
    createMessagesDeclaration: "./messages/en/common.json",
  },
});

const nextConfig: NextConfig = {
  /* Standalone output for the self-hosted VPS deploy (decision 23). */
  output: "standalone",
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
