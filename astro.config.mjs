import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://appsforchange.org",
  redirects: {
    "/apps/goal-getter": "/apps/goals-by-afc",
    "/apps/care-about-you": "/apps/kind-by-afc",
    "/apps/advocates-compass": "/apps/advocate-by-afc",
    "/apps/beat-the-craving": "/apps/abstain-by-afc",
  },
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
