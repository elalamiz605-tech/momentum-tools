import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Document, Paragraph, Packer } from "docx";

GlobalWorkerOptions.workerSrc = worker;

export async function convert(
  file: File,
  progress: (page: number, total: number) => void,
) {
  const task = getDocument({ data: await file.arrayBuffer(), useWasm: false });
  try {
    const pdf = await task.promise;
    if (pdf.numPages > 100) throw Error("limit");
    const children: Paragraph[] = [];
    const missing: number[] = [];
    let length = 0;
    for (let n = 1; n <= pdf.numPages; n++) {
      progress(n, pdf.numPages);
      const page = await pdf.getPage(n);
      const { items } = await page.getTextContent();
      const lines: string[] = [];
      let line = "",
        y = 0;
      function flush() {
        if (line.trim()) lines.push(line.trim());
        line = "";
      }
      for (const item of items) {
        if (!("str" in item)) continue;
        if (Math.abs(item.transform[5] - y) > Math.max(2, item.height / 2))
          flush();
        y = item.transform[5];
        line += item.str;
        if (item.hasEOL) flush();
      }
      flush();
      page.cleanup();
      if (!lines.length) missing.push(n);
      for (const [i, text] of lines.entries()) {
        length += text.length;
        if (length > 2000000 || children.length >= 40000) throw Error("limit");
        children.push(
          new Paragraph({
            text,
            pageBreakBefore: i === 0 && children.length > 0,
            spacing: { after: 0 },
          }),
        );
      }
    }
    if (!children.length) throw Error("ocr");
    const blob = await Packer.toBlob(
      new Document({ sections: [{ children }] }),
    );
    return { blob, missing };
  } finally {
    await task.destroy();
  }
}
