import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const all = process.env.ALL_BROWSERS === "1";
export default defineConfig({
  use: { baseURL: "http://127.0.0.1:4332" },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        launchOptions: {
          executablePath:
            !all && existsSync("/usr/bin/chromium")
              ? "/usr/bin/chromium"
              : undefined,
        },
      },
    },
    ...(all
      ? ([
          {
            name: "firefox",
            use: {
              browserName: "firefox",
              launchOptions: {
                firefoxUserPrefs: {
                  "browser.helperApps.neverAsk.saveToDisk": "image/webp,image/jpeg,image/png",
                  "browser.download.always_ask_before_handling_new_types": false,
                },
              },
            },
          },
          { name: "webkit", use: { browserName: "webkit" } },
        ] as const)
      : []),
  ],
  webServer: {
    command: "npm run preview -- --ignore-lock --port 4332 --host 127.0.0.1",
    port: 4332,
  },
});
