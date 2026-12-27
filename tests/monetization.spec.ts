import { practical } from "../src/practical";
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { examples } from "../src/examples";

for (const [lang, prefix] of ["", "fr/", "es/"].entries()) {
  test("Guide examples " + (prefix || "en"), () => {
    const slugs = practical.map(([slug]) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(Object.keys(examples).sort()).toEqual([...slugs].sort());
    for (const [slug, translations] of Object.entries(examples)) {
      const html = readFileSync(`dist/${prefix}guides/${slug}/index.html`, "utf8");
      expect(html).toContain(translations[lang][0]);
      expect(html).toContain(["Final check", "Dernière vérification", "Comprobación final"][lang]);
      expect(html).not.toMatch(/adsbygoogle|doubleclick\.net/);
    }
  });

  test("Mobile cookie choices " + (prefix || "en"), async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`/${prefix}cookies/`);
    await expect(page.locator("main")).toContainText("_ga_YDRHS356JV");
    for (const button of ["#allow", "#deny"]) {
      await expect(page.locator(button)).toBeInViewport({ ratio: 1 });
    }
    await page.click("#deny");
    await page.reload();
    await expect(page.locator("#choices")).toBeHidden();
    await page.click("[data-open-settings]");
    await expect(page.locator("#deny")).toBeFocused();
    await page.click("#deny");
    await expect(page.locator('script[src*="googletagmanager"],script[src*="adsbygoogle"]')).toHaveCount(0);
  });
}
