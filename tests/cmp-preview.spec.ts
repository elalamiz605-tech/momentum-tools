import { test, expect } from "@playwright/test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildPreview, validateTag } from "../scripts/cmp-preview.mjs";

const origin = "https://fundingchoicesmessages.google.com";
const tag = origin + "/i/pub-3891329510087954";

test("CMP sandbox rejects arbitrary scripts and cannot replace dist", async () => {
  for (const url of ["", tag + "/other", tag + "?x=1", tag.replace("3891", "7777"),
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]) {
    expect(() => validateTag(url)).toThrow();
  }
  await expect(buildPreview("dist", tag)).rejects.toThrow(/EEXIST/);
  expect(await readFile("dist/_headers", "utf8")).not.toContain(origin);
});

test("Isolated CMP preview enforces CSP and falls back on loading failure", async ({page}) => {
  const temp = await mkdtemp(join(tmpdir(), "momentum-cmp-"));
  const out = join(temp, "preview");
  try {
    await buildPreview(out, tag);
    const headers = await readFile(join(out, "_headers"), "utf8");
    const csp = headers.match(/Content-Security-Policy: (.+)/)![1];
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|googlesyndication|doubleclick/);
    const remote: string[] = [];
    let blocked = false;
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.hostname !== "127.0.0.1") {
        remote.push(url.href);
        if (url.href !== tag || blocked) return route.abort();
        return route.fulfill({ contentType: "application/javascript", body:
          'window.__tcfapi = (cmd, v, cb) => cb({gdprApplies:true,eventStatus:"cmpuishown"}, true);' });
      }
      if (route.request().resourceType() !== "document") return route.continue();
      return route.fulfill({ contentType:"text/html", headers:{"content-security-policy":csp},
        body: await readFile(join(out, url.pathname, "index.html"), "utf8") });
    });
    for (const path of ["/", "/fr/", "/es/"]) {
      const url = path + "guides/qr-print-test/";
      expect(await readFile(join("dist", url, "index.html"), "utf8")).not.toContain(origin);
      await page.goto(url);
      await expect(page.locator("#choices")).toBeHidden();
      await page.click("#manage");
      await expect(page.locator("#choices")).toBeHidden();
    }
    blocked = true;
    await page.reload();
    await expect(page.locator("#choices")).toBeVisible();
    await page.click("#deny");
    expect(remote).toEqual(Array(4).fill(tag));
  } finally {
    await rm(temp, {recursive:true, force:true});
  }
});
