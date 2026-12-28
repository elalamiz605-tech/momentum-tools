import { slugs, languages, path as route } from "../src/data";
import { test, expect } from "@playwright/test";
import jsQR from "jsqr";
import { readFile } from "node:fs/promises";
test("mobile and SEO", async ({ page, request }) => {
  test.setTimeout(120000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const links = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  expect(links.map((m) => m[1])).toEqual(
    languages.flatMap((_, l) =>
      slugs.map((_, i) => "https://tools.momentum-habits.com" + route(l, i)),
    ),
  );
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
  test(action, async ({ page, browserName }) => {
    await page.goto("/image-" + action + "/");
    // Exercise the real refusal path before interacting with the export controls.
    await page.locator("#deny").click();
    await expect(page.locator("#choices")).toBeHidden();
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
      const link = page.locator("#download");
      const extension = type === "jpeg" ? "jpg" : type;
      const filename = "input-momentum." + extension;
      await expect(link).toHaveAttribute("download", filename);
      await expect(link).toHaveAttribute("href", /^blob:/);
      await page.locator("#preview").evaluate((img: HTMLImageElement) => img.decode());
      await link.evaluate((a) => a.scrollIntoView({ block: "center" }));
      await link.click({ trial: true, timeout: 5000 });
      let data: Buffer;
      if (browserName === "firefox" && type === "webp") {
        // Playwright Firefox misses the WebP download event. The mandatory
        // geckodriver test checks the actual file and compares it to the preview.
        const header = await link.evaluate(async (a: HTMLAnchorElement) => {
          const image = await (await fetch(a.href)).blob();
          return Array.from(new Uint8Array(await image.slice(0, 12).arrayBuffer()));
        });
        data = Buffer.from(header);
        expect(data.toString("ascii", 8)).toBe("WEBP");
        await link.click({ noWaitAfter: true });
      } else {
        const [download] = await test.step("Download " + filename, () =>
          Promise.all([
            page.waitForEvent("download", { timeout: 10000 }),
            // The download event and completed file are the completion signals.
            link.click({ timeout: 5000, noWaitAfter: true }),
          ]),
        );
        expect(download.suggestedFilename()).toBe(filename);
        expect(await download.failure()).toBeNull();
        data = await readFile(await download.path());
      }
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
import axe from "axe-core";
import { toolIds } from "../src/data";
test("routes, metadata, structured data and responsive layout", async ({
  page,
  request,
}) => {
  test.setTimeout(240000);
  const base = "https://tools.momentum-habits.com";
  const urls = languages.flatMap((_, l) => slugs.map((_, i) => route(l, i)));
  const titles = new Set(),
    descriptions = new Set();
  expect(await (await request.get("/robots.txt")).text()).toContain(
    base + "/sitemap.xml",
  );
  for (const [idx, u] of urls.entries()) {
    const response = await page.goto(u);
    expect(response?.status(), u).toBe(200);
    const i = idx % slugs.length,
      l = Math.floor(idx / slugs.length);
    await expect(page.locator("html")).toHaveAttribute("lang", languages[l]);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const [j, key] of [...languages, "x-default"].entries())
      await expect(
        page.locator('link[hreflang="' + key + '"]'),
      ).toHaveAttribute("href", base + route(j % 3, i));
    const meta = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector<HTMLMetaElement>(
        "meta[name=description]",
      )!.content,
      schema: Array.from(
        document.querySelectorAll('script[type="application/ld+json"]'),
        (s) => JSON.parse(s.textContent!),
      ),
      links: Array.from(
        document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'),
        (a) => a.pathname,
      ),
    }));
    expect(meta.schema.at(-1).url).toBe(base + u);
    expect(meta.links.filter((x) => !urls.includes(x))).toEqual([]);
    titles.add(meta.title);
    descriptions.add(meta.description);
    for (const width of [320, 360, 375, 390, 412, 768, 1024, 1366, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        u + " at " + width,
      ).toBe(width);
    }
  }
  expect(titles.size).toBe(urls.length);
  expect(descriptions.size).toBe(urls.length);
  const missing = await request.get("/missing-page/");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("noindex");
});
test("axe WCAG checks, labels and skip link", async ({ page }) => {
  test.setTimeout(150000);
  for (const i of [0, ...toolIds, 7, 11, 16]) {
    await page.goto(route(1, i));
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () =>
      (
        await (window as unknown as Window & { axe: typeof axe }).axe.run({
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
          },
        })
      ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    );
    expect.soft(violations, slugs[i]).toEqual([]);
    if (i === 4 || i === 1)
      await expect(page.getByRole("slider")).toHaveAccessibleName(
        i === 4 ? "Longueur" : "Qualité",
      );
  }
});
test("resize, limits, target, reset and no remote uploads", async ({
  page,
}) => {
  await page.goto("/fr/resize-image/");
  const png = await page.screenshot();
  const file = { name: "sample.png", mimeType: "image/png", buffer: png };
  const sent: string[] = [];
  page.on("request", (r) => {
    if (
      r.method() !== "GET" ||
      (r.url().startsWith("http") &&
        !r.url().startsWith("http://127.0.0.1:4332/"))
    )
      sent.push(r.url());
  });
  await page.fill("#width", "320");
  await page.setInputFiles("#file", file);
  await expect(page.locator("#preview")).toHaveJSProperty("naturalWidth", 320);
  await page.click("#reset");
  await expect(page.locator("#download")).toBeHidden();
  await page.setInputFiles("#file", {
    ...file,
    buffer: Buffer.from("invalid"),
  });
  await expect(page.locator("[role=alert]")).toBeVisible();
  await page.goto("/image-compressor/");
  await page.fill("#target", "1");
  await page.setInputFiles("#file", file);
  await expect(page.locator("[role=alert]")).toBeVisible();
  await page.fill("#target", "100");
  await page.waitForSelector("#download");
  expect(
    await page
      .locator("#download")
      .evaluate(
        async (a: HTMLAnchorElement) =>
          (await (await fetch(a.href)).blob()).size,
      ),
  ).toBeLessThanOrEqual(100000);
  expect(sent).toEqual([]);
});
test("case, speech, QR templates and password options", async ({ page }) => {
  await page.goto("/es/text-case/");
  await page.fill("#words", "mañana été");
  await expect(page.locator("#result")).toHaveValue("MAÑANA ÉTÉ");
  await page.goto("/word-counter/");
  await page.fill("#words", "One two.\n\nThree!");
  await page.fill("#speaking", "2");
  await expect(page.locator("#metrics b")).toHaveText([
    "13",
    "2",
    "2",
    "3",
    "2",
  ]);
  await page.goto("/password-generator/");
  await page.check("#exclude");
  await page.locator("#length").press("End");
  await page.click("#show");
  await expect(page.locator("#password")).toHaveValue(/^[^Il1O0o]{128}$/);
  await page.goto("/qr-code-generator/");
  for (const kind of ["Wi-Fi", "Email", "tel", "vCard"]) {
    await page.selectOption("#kind", kind);
    await page.fill(
      "#qr",
      kind === "tel"
        ? "123456"
        : kind === "Email"
          ? "hello@example.org"
          : "example",
    );
    if (await page.isVisible("#extra")) await page.fill("#extra", "12345678");
    await expect(page.locator("#svg")).toBeVisible();
  }
});
test("local processing under the production CSP", async ({ page }) => {
  test.setTimeout(90000);
  const csp = (await readFile("public/_headers", "utf8")).match(
    /Content-Security-Policy: (.+)/,
  )![1];
  const outbound: string[] = [];
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", async (route) => {
    const req = route.request();
    if (
      req.method() !== "GET" ||
      new URL(req.url()).origin !== "http://127.0.0.1:4332"
    ) {
      outbound.push(req.url());
      return route.abort();
    }
    if (req.resourceType() !== "document") return route.continue();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), "content-security-policy": csp },
    });
  });
  for (const lang of ["", "fr/", "es/"]) {
    await page.goto("/" + lang + "password-generator/");
    await page.selectOption("#generation", "phrase");
    expect(
      await page
        .locator("#password")
        .evaluate((e: HTMLInputElement) => e.value.split("-").length),
    ).toBe(18);
    await page.goto("/" + lang + "qr-code-generator/");
    await page.fill("#qr", "https://example.org/");
    await expect(page.locator("#download")).toBeVisible();
    await page.goto("/" + lang + "word-counter/");
    await page.fill("#words", "été café");
    await expect(page.locator("strong").first()).toHaveText("2");
  }
  expect(errors).toEqual([]);
  expect(outbound).toEqual([]);
});
test("local clipboard fallback, case options, QR SVG and image limits", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw new Error("Permission denied");
        },
      },
    }),
  );
  await page.goto("/fr/text-case/");
  await page.fill("#words", "voici ÉTÉ");
  await page.selectOption("#mode", "title");
  await expect(page.locator("#result")).toHaveValue("Voici Été");
  await page.click("#copy");
  await expect(page.locator("#copy")).toHaveText("Copiez manuellement");
  await page.click("#reset");
  await expect(page.locator("#result")).toHaveValue("");
  await page.goto("/fr/qr-code-generator/");
  await page.selectOption("#pixels", "512");
  await page.selectOption("#level", "H");
  await page.selectOption("#ink", "#391073");
  await page.fill("#qr", "https://example.org");
  await expect(page.locator("canvas")).toHaveAttribute("width", "512");
  const done = page.waitForEvent("download");
  await page.click("#svg");
  const text = await readFile(await (await done).path(), "utf8");
  expect(text).toContain("<svg");
  expect(text).toContain("#391073");
  await page.goto("/fr/image-compressor/");
  const buffer = await readFile("public/touch.png");
  buffer.writeUInt32BE(200000, 16);
  await page.setInputFiles("#file", {
    name: "large.png",
    mimeType: "image/png",
    buffer,
  });
  await expect(page.getByRole("alert")).toContainText("32 MP");
  await expect(page.locator("#download")).toBeHidden();
});
