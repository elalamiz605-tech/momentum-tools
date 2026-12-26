import { test, expect, type Page } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import { readFile } from "node:fs/promises";

async function pdf(width: number, count = 1) {
  const doc = await PDFDocument.create();
  for (let i = 0; i < count; i++) doc.addPage([width, 600]);
  return {
    name: width + ".pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from(await doc.save({ useObjectStreams: false })),
  };
}
async function result(page: Page) {
  await page.click("#process");
  await expect(page.locator("#download")).toBeVisible();
  const wait = page.waitForEvent("download");
  await page.click("#download");
  const bytes = await readFile(await (await wait).path());
  return { size: bytes.length, doc: await PDFDocument.load(bytes) };
}
test("merge PDFs in selected order on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/fr/merge-pdf/");
  await page.setInputFiles("#documents", [await pdf(310), await pdf(420)]);
  await page.getByRole("button", { name: "Monter 420.pdf" }).click();
  expect((await result(page)).doc.getPages().map((p) => p.getWidth())).toEqual([
    420, 310,
  ]);
  await page.click("#clear");
  await expect(page.locator("#download")).toBeHidden();
});
test("images to landscape A4", async ({ page }) => {
  await page.goto("/es/images-to-pdf/");
  const buffer = await page.screenshot({
    clip: { x: 0, y: 0, width: 220, height: 100 },
  });
  await page.setInputFiles("#documents", {
    name: "foto.png",
    mimeType: "image/png",
    buffer,
  });
  expect((await result(page)).doc.getPage(0).getWidth()).toBeCloseTo(841.89);
});
test("compress and reject corrupt PDF", async ({ page }) => {
  await page.goto("/compress-pdf/");
  const file = await pdf(300, 30);
  await page.setInputFiles("#documents", file);
  const { size, doc } = await result(page);
  expect(size).toBeLessThan(file.buffer.length);
  expect(doc.getPageCount()).toBe(30);
  await page.setInputFiles("#documents", {
    ...file,
    buffer: Buffer.from("bad"),
  });
  await page.click("#process");
  await expect(page.locator("[role=alert]")).toBeVisible();
  await expect(page.locator("#download")).toBeHidden();
});

test("Spanish PDF to editable Word on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/es/pdf-a-word/");
  const doc = await PDFDocument.create();
  doc.addPage().drawText("España & acción");
  doc.addPage();
  doc.addPage().drawText("Última página");
  await page.setInputFiles("#documents", {
    name: "cv.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from(await doc.save()),
  });
  await page.click("#process");
  await expect(page.locator("#download")).toBeVisible();
  await expect(page.locator("[role=alert]")).toContainText("sin texto · 2");
  const wait = page.waitForEvent("download");
  await page.click("#download");
  const file = await wait;
  expect(file.suggestedFilename()).toBe("cv.docx");
  const { execFileSync } = await import("node:child_process");
  const xml = execFileSync(
    "unzip",
    ["-p", await file.path(), "word/document.xml"],
    { encoding: "utf8" },
  );
  expect(xml).toMatch(/España &amp; acción.*pageBreakBefore.*Última página/s);
  await page.click("#clear");
  await page.setInputFiles("#documents", await pdf(400));
  await page.click("#process");
  await expect(page.locator("[role=alert]")).toContainText("OCR");
  await expect(page.locator("#download")).toBeHidden();
});
