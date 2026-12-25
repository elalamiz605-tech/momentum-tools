const el = <T extends HTMLElement = HTMLInputElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const tool = Number(el(".panel")?.dataset.tool);
const download = el<HTMLAnchorElement>("#download");
const error = el("[role=alert]");
if (tool === 1 || tool === 2) {
  const file = el("#file"),
    quality = el("#quality"),
    preview = el<HTMLImageElement>("#preview"),
    status = el("#status");
  let version = 0,
    url = "",
    timer = 0;
  function update() {
    const id = ++version;
    clearTimeout(timer);
    if (url) URL.revokeObjectURL(url);
    preview.hidden = download.hidden = error.hidden = true;
    status.textContent = "";
    if (quality) el("#percent").textContent = quality.value + "%";
    const f = file.files?.[0];
    if (!f) return;
    status.textContent = "…";
    timer = window.setTimeout(async () => {
      try {
        if (
          f.size > 25e6 ||
          !["image/jpeg", "image/webp", "image/png"].includes(f.type)
        )
          throw Error();
        const bitmap = await createImageBitmap(f);
        const c = document.createElement("canvas");
        try {
          if (id !== version) return;
          if (bitmap.width * bitmap.height > 32e6) throw Error();
          c.width = bitmap.width;
          c.height = bitmap.height;
          const ctx = c.getContext("2d")!;
          const type = quality
            ? f.type === "image/jpeg"
              ? "jpeg"
              : "webp"
            : el("#format").value;
          if (type === "jpeg") {
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, c.width, c.height);
          }
          ctx.drawImage(bitmap, 0, 0);
          const blob = await new Promise<Blob | null>((resolve) =>
            c.toBlob(
              resolve,
              "image/" + type,
              quality ? +quality.value / 100 : 0.94,
            ),
          );
          if (id !== version) return;
          if (!blob || blob.type !== "image/" + type) throw Error();
          url = URL.createObjectURL(blob);
          preview.src = download.href = url;
          download.download = "momentum." + (type === "jpeg" ? "jpg" : type);
          status.textContent =
            f.size + " B → " + blob.size + " B · " + type.toUpperCase();
          preview.hidden = download.hidden = false;
        } finally {
          bitmap.close();
        }
      } catch {
        if (id === version) {
          status.textContent = "";
          error.hidden = false;
        }
      }
    }, 150);
  }
  file.onchange = update;
  (quality || el("#format")).oninput = update;
}
if (tool === 3) {
  const text = el("#qr"),
    canvas = el<HTMLCanvasElement>("canvas");
  let revision = 0;
  text.oninput = async () => {
    const id = ++revision;
    canvas.hidden = download.hidden = error.hidden = true;
    if (!text.value) return;
    try {
      const qr = await import("qrcode");
      if (id !== revision) return;
      await qr.toCanvas(canvas, text.value, { width: 1024, margin: 4 });
      if (id !== revision) return;
      download.href = canvas.toDataURL();
      download.download = "momentum-qr.png";
      canvas.hidden = download.hidden = false;
    } catch {
      if (id === revision) error.hidden = false;
    }
  };
}
if (tool === 4) {
  const boxes = Array.from(
    document.querySelectorAll<HTMLInputElement>("[type=checkbox]"),
  );
  const length = el("#length"),
    out = el("#password"),
    copy = el("#copy"),
    label = copy.textContent;
  const chars = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "!@#$%&*+-=?_",
  ];
  function generate() {
    const selected = chars.filter((_, i) => boxes[i].checked);
    boxes.forEach((b) => (b.disabled = selected.length === 1 && b.checked));
    const pool = selected.join("");
    el("#size").textContent = length.value;
    copy.textContent = label;
    // Reject biased bytes and candidates missing a requested group.
    let result = "";
    do {
      result = "";
      while (result.length < +length.value) {
        for (const byte of crypto.getRandomValues(new Uint8Array(128))) {
          if (byte < 256 - (256 % pool.length))
            result += pool[byte % pool.length];
          if (result.length === +length.value) break;
        }
      }
    } while (
      !selected.every((group) =>
        Array.from(result).some((c) => group.includes(c)),
      )
    );
    out.value = result;
  }
  generate();
  el("#generate").onclick = generate;
  el(".panel").oninput = generate;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(out.value);
      copy.textContent = copy.dataset.success!;
    } catch {
      out.select();
      copy.textContent = "Ctrl / ⌘ + C";
    }
  };
}
if (tool === 5) {
  const input = el("#words"),
    counts = document.querySelectorAll("strong");
  const segmenter = new Intl.Segmenter(document.documentElement.lang, {
    granularity: "word",
  });
  const graphemes = new Intl.Segmenter();
  input.oninput = () => {
    let words = 0,
      characters = 0;
    for (const part of segmenter.segment(input.value))
      if (part.isWordLike) words++;
    for (const _ of graphemes.segment(input.value)) characters++;
    [words, characters, Math.ceil(words / 200)].forEach(
      (v, i) => (counts[i].textContent = String(v)),
    );
  };
}
