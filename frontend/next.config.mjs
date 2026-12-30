/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The company page used to have a misspelled address
  redirects: async () => [{ source: "/moonwalk-ai", destination: "/moonwalker-ai", permanent: true }],
  // App pages authenticate in the browser, so the server can't prerender them for instant
  // navigation. Only validate segments that opt in with `export const instant`.
  experimental: {
    instantInsights: {
      validationLevel: "manual-warning",
    },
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

export default nextConfig;
