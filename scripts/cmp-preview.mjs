// Build an isolated, non-indexable preview. Never alter the Pages production output.
import { readFile, writeFile, mkdir, cp } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const origin = "https://fundingchoicesmessages.google.com";
const prefix = origin + "/i/pub-3891329510087954";
export function validateTag(src) {
  if (!src || (src !== prefix && src !== prefix + "?ers=1"))
    throw Error("Provide the confirmed Google messaging URL for this publisher");
  return src;
}

export async function buildPreview(output, src) {
  validateTag(src);
  // mkdir deliberately fails for an existing directory (including dist).
  await mkdir(output);
  const headers = await readFile("dist/_headers", "utf8");
  const rules = headers.replace(/(script-src|connect-src|img-src) 'self'/g,
    "$1 'self' " + origin).replace("object-src 'none'", "frame-src 'self' " + origin + "; object-src 'none'");
  await writeFile(join(output, "_headers"), rules.replace("/*\n", "/*\n  X-Robots-Tag: noindex, nofollow\n"));
  await cp("dist/_astro", join(output, "_astro"), { recursive: true });
  for (const asset of ["touch.png", "mark.svg"]) await cp("dist/" + asset, join(output, asset));
  for (const lang of ["", "fr/", "es/"]) {
    const dir = lang + "guides/qr-print-test";
    const source = await readFile("dist/" + dir + "/index.html", "utf8");
    // Run before deferred Astro modules. A failed request leaves local consent available.
    const tag = '<meta name="robots" content="noindex,nofollow">' +
      '<script referrerpolicy="no-referrer" src="' + src + '"></script>';
    await mkdir(join(output, dir), { recursive: true });
    await writeFile(join(output, dir, "index.html"), source.replace("</head>", tag + "</head>"));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await buildPreview("cmp-preview", process.env.CMP_PREVIEW_TAG);
