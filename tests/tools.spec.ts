import { test, expect } from "@playwright/test";
import jsQR from "jsqr";
import { readFile } from "node:fs/promises";
test("mobile and SEO", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const links = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  expect(links.length).toBe(27);
  await page.setViewportSize({ width: 360, height: 800 });
  for (const [, url] of links) {
    await page.goto(new URL(url).pathname);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      url,
    );
    await expect(page.locator("link[hreflang]")).toHaveCount(4);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      url,
    ).toBe(360);
  }
});
test("word segmentation", async ({ page }) => {
  await page.goto("/fr/word-counter/");
  await page.fill("textarea", "été café 😊");
  await expect(page.locator("strong")).toHaveText(["2", "10", "1"]);
});
test("password selection", async ({ page }) => {
  await page.goto("/es/password-generator/");
  const value = page.locator("#password");
  const initial = await value.inputValue();
  expect(initial).toHaveLength(20);
  for (const i of [0, 1, 3])
    await page.locator("[type=checkbox]").nth(i).uncheck();
  await page.click("#generate");
  await expect(value).toHaveValue(/^\d{20}$/);
});
test("QR round trip", async ({ page }) => {
  await page.goto("/qr-code-generator/");
  await page.fill("textarea", "https://tools.momentum-habits.com/");
  await page.waitForSelector("#download");
  const pixels = await page
    .locator("canvas")
    .evaluate((c: HTMLCanvasElement) => {
      const small = document.createElement("canvas");
      small.width = small.height = 256;
      const ctx = small.getContext("2d")!;
      ctx.drawImage(c, 0, 0, 256, 256);
      return Array.from(ctx.getImageData(0, 0, 256, 256).data);
    });
  expect(jsQR(new Uint8ClampedArray(pixels), 256, 256)?.data).toBe(
    "https://tools.momentum-habits.com/",
  );
});
for (const action of ["compressor", "converter"])
  test(action, async ({ page }) => {
    await page.goto("/image-" + action + "/");
    const png = await page.screenshot();
    await page.setInputFiles("#file", {
      name: "input.png",
      mimeType: "image/png",
      buffer: png,
    });
    await page.waitForSelector("#download");
    if (action === "compressor") {
      const before = await page.textContent("#status");
      await page.locator("#quality").press("Home");
      await expect(page.locator("#status")).toContainText("WEBP");
      expect(await page.textContent("#status")).not.toBe(before);
    }
    for (const type of action === "converter"
      ? ["jpeg", "png", "webp"]
      : ["webp"]) {
      if (action === "converter") await page.selectOption("#format", type);
      await expect(page.locator("#status")).toContainText(type.toUpperCase());
      const finished = page.waitForEvent("download");
      await page.click("#download");
      const data = await readFile(await (await finished).path());
      expect(data.toString("hex", 0, 4)).toBe(
        (
          { jpeg: "ffd8ffe0", png: "89504e47", webp: "52494646" } as Record<
            string,
            string
          >
        )[type],
      );
    }
  });
