import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const csp = readFileSync("public/_headers", "utf8").match(
  /Content-Security-Policy: (.+)/,
)![1];
for (const prefix of ["/", "/fr/", "/es/"])
  test("Consent Mode " + prefix, async ({ page, context }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const external: string[] = [];
    await page.route("**/*", async (route) => {
      const r = route.request();
      if (new URL(r.url()).hostname !== "127.0.0.1") {
        external.push(r.url());
        return route.fulfill({
          contentType: "application/javascript",
          body: 'document.cookie="_ga=test;path=/"',
        });
      }
      if (r.resourceType() !== "document") return route.continue();
      const response = await route.fetch();
      return route.fulfill({
        response,
        headers: { ...response.headers(), "content-security-policy": csp },
      });
    });
    await page.goto(prefix + "word-counter/?email=SECRET#SECRET");
    await expect(page.locator("#choices")).toBeVisible();
    await page.click("#deny");
    await page.reload();
    await expect(page.locator("#choices")).toBeHidden();
    await page.fill("#words", "SECRET");
    expect(external).toEqual([]);
    expect(
      (await context.cookies()).some((c) => c.name.startsWith("_ga")),
    ).toBe(false);
    await page.click("#manage");
    await page.click("#allow");
    await expect.poll(() => external.length).toBe(1);
    await page.fill("#words", "SECRET2");
    await page.fill("#words", "SECRET3");
    const queue = await page

      .locator("html")
      .evaluate(() =>
        (window as any).dataLayer.map((a: IArguments) => Array.from(a)),
      );
    expect(JSON.stringify(queue)).not.toContain("SECRET");
    expect(queue.map((a: string[]) => a[1])).toEqual([
      "default",
      "update",
      expect.anything(),
      "G-YDRHS356JV",
      "page_view",
      "tool_use",
    ]);
    expect(queue[1][2]).toEqual({
      ...queue[0][2],
      analytics_storage: "granted",
    });
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => typeof (window as any).gtag)).toBe(
      "function",
    );
    expect(queue[3][2].page_location).toBe(
      new URL(page.url()).origin + prefix + "word-counter/",
    );
    expect(queue[3][2].send_page_view).toBe(false);
    expect(queue[5][2].tool_id).toBe("word-counter");
    expect((await context.cookies()).some((c) => c.name === "_ga")).toBe(true);
    await page.click("#manage");
    await page.click("#deny");
    expect((await context.cookies()).some((c) => c.name === "_ga")).toBe(false);
    await expect
      .poll(() =>
        page.evaluate(() => Reflect.get(window, "ga-disable-G-YDRHS356JV")),
      )
      .toBe(true);
  });

test("Expired choice, PDF metadata and withdrawal across tabs", async ({
  page,
  context,
}) => {
  const loads: string[] = [];
  await context.route("https://**/*", (route) => {
    loads.push(route.request().url());
    return route.fulfill({
      contentType: "application/javascript",
      body: "/* mock */",
    });
  });
  await page.goto("/es/merge-pdf/");
  await page.evaluate(() =>
    localStorage.setItem(
      "momentum.analytics.v1",
      JSON.stringify({ choice: true, until: Date.now() - 1 }),
    ),
  );
  await page.reload();
  await expect(page.locator("#choices")).toBeVisible();
  expect(loads).toEqual([]);
  await page.click("#allow");
  await page.setInputFiles("#documents", {
    name: "SECRET.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("PRIVATE"),
  });
  const commands = await page

    .locator("html")
    .evaluate(() => JSON.stringify((window as any).dataLayer));
  expect(commands).toContain("merge-pdf");
  expect(commands.match(/tool_use/g)).toHaveLength(1);
  expect(commands).not.toMatch(/SECRET|PRIVATE/);
  const other = await context.newPage();
  await other.goto("/fr/");
  await expect(other.locator('head script[src*="gtag/js"]')).toHaveCount(1);
  await other.click("#manage");
  await other.click("#deny");
  await expect
    .poll(() =>
      page.evaluate(() => Reflect.get(window, "ga-disable-G-YDRHS356JV")),
    )
    .toBe(true);
  expect(loads).toEqual(
    Array(2).fill("https://www.googletagmanager.com/gtag/js?id=G-YDRHS356JV"),
  );
});
