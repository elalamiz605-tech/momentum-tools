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
    expect(queue[3][2].send_page_view).toBe(true);
    expect(queue[4][2].tool_id).toBe("word-counter");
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

for (const host of [
  "preview.momentum-tools.pages.dev",
  "tools.momentum-habits.com",
]) {
  test("GA cookie scope and late writes " + host, async ({ page, context }) => {
    const origin = "https://" + host;
    const parent = host.slice(host.indexOf(".") + 1);
    const url = origin + "/fr/word-counter/";
    const names = ["_ga", "_ga_YDRHS356JV"];
    const cookies = async () =>
      (await context.cookies()).filter((c) => names.includes(c.name));
    let loads = 0;
    await page.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.origin === origin)
        return route.fulfill({
          path:
            "dist" +
            u.pathname +
            (u.pathname.endsWith("/") ? "index.html" : ""),
          headers: { "content-security-policy": csp },
        });
      expect(u.href).toBe(
        "https://www.googletagmanager.com/gtag/js?id=G-YDRHS356JV",
      );
      loads++;
      return route.fulfill({
        contentType: "application/javascript",
        body: 'document.cookie="_ga=active; Secure; Path=/"',
      });
    });
    await page.goto(url);
    await page.evaluate((parent) => {
      document.cookie = "theme=dark; Path=/";
      document.cookie = "_ga=host; Path=/; Secure";
      document.cookie =
        "_ga=domain; Domain=" +
        location.hostname +
        "; Path=/fr; Secure; Max-Age=86400";
      document.cookie =
        "_ga_YDRHS356JV=parent; Domain=" +
        parent +
        "; Path=/fr/; Secure; Expires=Wed, 01 Jan 2031 00:00:00 GMT";
      document.cookie = "_ga_YDRHS356JV=path; Path=/fr/word-counter/; Secure";
    }, parent);
    expect(await cookies()).toHaveLength(4);
    await page.click("#deny");
    await expect.poll(cookies).toEqual([]);
    await page.reload();
    expect(loads).toBe(0);
    await page.click("#manage");
    await page.click("#allow");
    await expect.poll(cookies).toHaveLength(1);
    await page.click("#manage");
    await page.click("#deny");
    await expect.poll(cookies).toEqual([]);
    await page.evaluate(
      () => (document.cookie = "_ga_YDRHS356JV=late; Secure; Path=/"),
    );
    await expect.poll(cookies).toEqual([]);
    await page.fill("#words", "test");
    await page.reload();
    await page.fill("#words", "again");
    expect(await cookies()).toEqual([]);
    expect(loads).toBe(1);
    expect(await page.evaluate(() => document.cookie)).toBe("theme=dark");
  });
}

test("Withdrawal during gtag download and explicit re-consent", async ({
  page,
  context,
}) => {
  let finish!: () => void;
  const delayed = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const script = "https://www.googletagmanager.com/gtag/js?id=G-YDRHS356JV";
  await page.route(script, async (route) => {
    await delayed;
    await route.fulfill({
      contentType: "application/javascript",
      body: 'document.cookie="_ga=late; Path=/"; window.mockLoaded=true',
    });
  });
  await page.goto("/fr/word-counter/");
  const loading = page.waitForRequest(script);
  await page.click("#allow");
  await loading;
  await page.click("#manage");
  await page.click("#deny");
  finish();
  await page.waitForFunction(() => Reflect.get(window, "mockLoaded"));
  const names = async () => (await context.cookies()).map((c) => c.name);
  await expect.poll(names).not.toContain("_ga");
  await page.click("#manage");
  await page.click("#allow");
  await page.evaluate(() => {
    document.cookie = "_ga=allowed; Path=/";
  });
  // Wait past the final scheduled cleanup to verify a new grant is respected.
  await page.waitForTimeout(4200);
  expect(await names()).toContain("_ga");
});

test("One automatic view per document, including consent changes and reload", async ({
  page,
}) => {
  const id = "G-YDRHS356JV";
  let loads = 0;
  await page.route(
    "https://www.googletagmanager.com/gtag/js?id=" + id,
    (route) => {
      loads++;
      return route.fulfill({
        contentType: "application/javascript",
        body: "/* commands inspected in dataLayer */",
      });
    },
  );
  const counts = () =>
    page.evaluate((id) => {
      const commands = Array.from(
        (window as any).dataLayer ?? [],
        (a: IArguments) => Array.from(a),
      );
      const configs = commands.filter(
        ([cmd, target]) => cmd === "config" && target === id,
      );
      return {
        configs: configs.length,
        automatic: configs.filter((a) => a[2].send_page_view !== false).length,
        manual: commands.filter((a) => a[0] === "event" && a[1] === "page_view")
          .length,
        uses: commands.filter((a) => a[0] === "event" && a[1] === "tool_use")
          .length,
      };
    }, id);
  await page.goto("/fr/word-counter/");
  expect(await counts()).toEqual({
    configs: 0,
    automatic: 0,
    manual: 0,
    uses: 0,
  });
  await page.click("#allow");
  const once = { configs: 1, automatic: 1, manual: 0, uses: 0 };
  expect(await counts()).toEqual(once);
  for (const action of ["allow", "deny", "allow"]) {
    await page.click("#manage");
    await page.click("#" + action);
    expect(await counts()).toEqual(once);
  }
  await page.evaluate(() => {
    window.dispatchEvent(
      new PageTransitionEvent("pageshow", { persisted: true }),
    );
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.fill("#words", "MOMTEST8472");
  await page.fill("#words", "MOMTEST8472 again");
  expect(await counts()).toEqual({ ...once, uses: 1 });
  await expect.poll(() => loads).toBe(1);
  await page.reload();
  await expect.poll(counts).toEqual(once);
  await expect.poll(() => loads).toBe(2);
});
