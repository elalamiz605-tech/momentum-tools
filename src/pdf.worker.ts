import { PDFDocument, PageSizes } from "pdf-lib";
import { checkDimensions } from "./image-limit";

async function photo(doc: PDFDocument, file: File) {
  await checkDimensions(file);
  const image = await createImageBitmap(file);
  try {
    const { width: w, height: h } = image;
    if (w * h > 32000000) throw Error();
    const ratio = Math.min(1, 2400 / Math.max(w, h));
    const canvas = new OffscreenCanvas(
      Math.max(1, Math.round(w * ratio)),
      Math.max(1, Math.round(h * ratio)),
    );
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const jpeg = await canvas.convertToBlob({
      type: "image/jpeg",
      quality: 0.9,
    });
    const pic = await doc.embedJpg(await jpeg.arrayBuffer());
    const [a, b] = PageSizes.A4;
    const page = doc.addPage(w > h ? [b, a] : [a, b]);
    const { width, height } = page.getSize();
    const scale = Math.min((width - 48) / w, (height - 48) / h);
    page.drawImage(pic, {
      x: (width - w * scale) / 2,
      y: (height - h * scale) / 2,
      width: w * scale,
      height: h * scale,
    });
  } finally {
    image.close();
  }
}

self.onmessage = async ({
  data,
}: {
  data: { tool: number; files: File[] };
}) => {
  try {
    let doc = await PDFDocument.create();
    for (const file of data.files) {
      if (data.tool === 19) {
        await photo(doc, file);
        continue;
      }
      const src = await PDFDocument.load(await file.arrayBuffer(), {
        updateMetadata: false,
        throwOnInvalidObject: true,
      });
      if (!src.getPageCount() || src.getPageCount() + doc.getPageCount() > 300)
        throw Error();
      if (data.tool === 20) doc = src;
      else
        for (const page of await doc.copyPages(src, src.getPageIndices()))
          doc.addPage(page);
    }
    const bytes = await doc.save({
      useObjectStreams: true,
      updateFieldAppearances: false,
    });
    self.postMessage(
      new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
    );
  } catch {
    self.postMessage(null);
  }
};
