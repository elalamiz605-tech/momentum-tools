import { expect, test } from "@playwright/test";

for (const prefix of ["/", "/fr/", "/es/"]) {
  test("Independent CMP and Analytics " + prefix, async ({ page, context }) => {
    const external: string[] = [];
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === "127.0.0.1") return route.continue();
      external.push(url.hostname);
      return route.fulfill({ contentType: "application/javascript", body: "" });
    });
    await page.addInitScript(() => {
      const w = window as any;
      w.__tcfapi = (command: string, version: number, listener: Function) => {
        if (command !== "addEventListener" || version !== 2) throw Error(command);
        w.notice = (eventStatus: string, allowed: boolean) =>
          listener({ eventStatus, gdprApplies: true, cmpStatus: "loaded",
            purpose: { consents: { 1: allowed } } }, true);
      };
      w.googlefc = {
        callbackQueue: [],
        showRevocationMessage() { w.notice("cmpuishown", false); },
      };
    });
    await page.goto(prefix + "word-counter/");
    const choices = page.locator("#choices");
    const ads = page.locator("#ad-settings");
    await expect(choices).toBeHidden();
    await page.evaluate(() => (window as any).notice("cmpuishown", false));
    await page.click("#manage");
    await expect(choices).toBeHidden();
    await page.evaluate(() => (window as any).notice("useractioncomplete", true));
    await expect(choices).toBeHidden();
    await expect(ads).toBeVisible();
    await page.click("#manage");
    await expect(choices).toBeVisible();
    await page.click("#deny");
    expect(external).toEqual([]);
    await ads.click();
    await expect(ads).toBeDisabled();
    await page.evaluate(() => (window as any).notice("useractioncomplete", false));
    await page.click("#manage");
    await page.click("#allow");
    await expect.poll(() => external.length).toBe(1);
    await ads.click();
    await page.evaluate(() => (window as any).notice("useractioncomplete", false));
    expect(await page.evaluate(() => JSON.parse(localStorage["momentum.analytics.v1"]).choice)).toBe(true);
    const commands = await page.evaluate(() =>
      (window as any).dataLayer.filter((args: IArguments) => args[0] === "consent")
        .map((args: IArguments) => args[2]),
    );
    expect(commands.length).toBeGreaterThanOrEqual(2);
    for (const command of commands) {
      expect(command).toMatchObject({
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
      });
    }
    await context.addCookies([{ name: "_ga", value: "test", url: page.url() }]);
    await page.click("#manage");
    await page.click("#deny");
    await page.reload();
    await expect(choices).toBeHidden();
    expect((await context.cookies()).filter(c => c.name.startsWith("_ga"))).toEqual([]);
    expect(external).toEqual(["www.googletagmanager.com"]);
  });
}

test("Outside CMP coverage the local analytics prompt remains available", async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).__tcfapi = (_cmd: string, _version: number, reply: Function) =>
      reply({ gdprApplies: false, eventStatus: "tcloaded" }, true);
  });
  await page.goto("/");
  await expect(page.locator("#choices")).toBeVisible();
  await expect(page.locator("#ad-settings")).toBeHidden();
  await page.click("#deny");
});
