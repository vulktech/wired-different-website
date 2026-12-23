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
    // Visitors use the domain above, not a second copy of the site on workers.dev.
    workersDev: false,
    // Preview URLs follow `workersDev` unless set, so keep them on here.
    previewUrls: true,
    // Unknown addresses get `src/pages/404.astro`.
    assets: { notFoundHandling: "404-page" },
  },
});
