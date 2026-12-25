import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4332",
    launchOptions: {
      executablePath: existsSync("/usr/bin/chromium")
        ? "/usr/bin/chromium"
        : undefined,
    },
  },
  webServer: { command: "npm run preview -- --ignore-lock --port 4332 --host 127.0.0.1", port: 4332 },
});
