import { defineConfig } from "cf/config";

// The site is static files only, so there's no Worker script: `pnpm run deploy` builds
// it and uploads `dist`.
export default defineConfig({
  // The akires47 Cloudflare account, for people who can reach more than one.
  accountId: "696ebef955bf0dbfdf25b25d42606d59",
  worker: {
    name: "wired-different-website",
    compatibilityDate: "2026-01-01",
    domains: ["imwireddifferent.com"],
    // Declaring a domain turns the workers.dev address off by default. Keep it on.
    workersDev: true,
    previewUrls: true,
    // Unknown addresses get `src/pages/404.astro`.
    assets: { notFoundHandling: "404-page" },
  },
});
