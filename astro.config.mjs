import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://tools.momentum-habits.com",
  trailingSlash: "always",
  vite: { build: { assetsInlineLimit: 0 }, plugins: [tailwind()] },
});
