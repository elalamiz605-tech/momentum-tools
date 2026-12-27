import { passphrase } from "./phrase";
import { checkDimensions } from "./image-limit";
const el = <T extends HTMLElement = HTMLInputElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const panel = el(".panel"),
  tool = Number(panel?.dataset.tool),
  lang = document.documentElement.lang;
const t = (en: string, fr: string, es: string) =>
  lang === "fr" ? fr : lang === "es" ? es : en;
const error = el("[role=alert]"),
  download = el<HTMLAnchorElement>("#download");
function alertUser(message = "") {
  error.textContent = message;
  error.hidden = !message;
}
const status = el("#status");
function bytes(n: number) {
  const mb = n >= 1e6;
  return (
    new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(
      n / (mb ? 1e6 : 1000),
    ) +
    " " +
    (mb ? t("MB", "Mo", "MB") : t("kB", "Ko", "kB"))
  );
}
if ([1, 2, 9].includes(tool)) {
  const file = el("#file"),
    quality = el("#quality"),
    preview = el<HTMLImageElement>("#preview"),
    original = el<HTMLImageElement>("#original"),
    width = el("#width"),
    target = el("#target"),
    format = el("#format");
  let timer = 0,
    revision = 0,
    src = "",
    exportUrl = "",
    url = "";
  const limit = t(
    "Use an image up to 25 MB and 32 MP.",
    "Limites de 25 Mo et 32 MP. Réduisez les dimensions.",
    "Usa una imagen de hasta 25 MB y 32 MP.",
  );
  function update() {
    const id = ++revision;
    clearTimeout(timer);
    alertUser();
    URL.revokeObjectURL(url);
    if (exportUrl) URL.revokeObjectURL(exportUrl);
    exportUrl = "";
    download.removeAttribute("href");
    download.hidden = preview.hidden = true;
    status.textContent = "";
    el("#quality-box").hidden = format?.value === "png";
    el("#percent").textContent = quality.value + "%";
    const f = file.files?.[0];
    if (!f) return;
    if (f.size > 25e6) return alertUser(limit);
    if (!["image/jpeg", "image/webp", "image/png"].includes(f.type))
      return alertUser(
        t(
          "Choose JPG, PNG or WebP.",
          "Choisissez JPG, PNG ou WebP.",
          "Elige JPG, PNG o WebP.",
        ),
      );
    if (
      (width && !width.checkValidity()) ||
      (target && !target.checkValidity())
    )
      return alertUser(
        t(
          "Check the numeric limit.",
          "Vérifiez la limite numérique.",
          "Comprueba el límite numérico.",
        ),
      );
    status.textContent = t("Processing…", "Traitement…", "Procesando…");
    timer = window.setTimeout(async () => {
      try {
        await checkDimensions(f);
        if (id !== revision) return;
        const bitmap = await createImageBitmap(f);
        const c = document.createElement("canvas");
        try {
          if (id !== revision) return;
          const w = width ? Number(width.value || 1200) : bitmap.width,
            h = Math.max(1, Math.round((bitmap.height * w) / bitmap.width));
          if (
            bitmap.width * bitmap.height > 32e6 ||
            w * h > 32e6 ||
            Math.max(w, h) > 32767
          )
            throw RangeError();
          if (!src) {
            src = URL.createObjectURL(f);
            original.src = src;
            original.hidden = false;
          }
          c.width = w;
          c.height = h;
          const ctx = c.getContext("2d")!;
          const type =
            format?.value ?? (f.type === "image/jpeg" ? "jpeg" : "webp");
          if (type === "jpeg") {
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, w, h);
          }
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(bitmap, 0, 0, w, h);
          const sourceSize = bitmap.width + "×" + bitmap.height;
          bitmap.close();
          async function encode(q: number) {
            const b = await new Promise<Blob | null>((resolve) =>
              c.toBlob(resolve, "image/" + type, q / 100),
            );
            if (!b || b.type !== "image/" + type) throw Error();
            return b;
          }
          let q = +quality.value,
            blob = await encode(q);
          const max = Number(target?.value || 0) * 1000;
          if (max && blob.size > max) {
            let lo = 1,
              hi = q - 1;
            while (lo <= hi && id === revision) {
              const mid = Math.floor((lo + hi) / 2),
                candidate = await encode(mid);
              if (candidate.size <= max) {
                q = mid;
                blob = candidate;
                lo = mid + 1;
              } else hi = mid - 1;
            }
            if (id !== revision) return;
            if (blob.size > max) {
              status.textContent = "";
              return alertUser(
                t(
                  "Target too small. Reduce dimensions first.",
                  "Cible trop basse. Réduisez d’abord les dimensions.",
                  "Objetivo demasiado bajo. Reduce primero las dimensiones.",
                ),
              );
            }
          }
          if (id !== revision) return;
          url = URL.createObjectURL(blob);
          preview.src = url;
          // Keep the preview decodable and offer the same WebP bytes as a
          // binary download, avoiding inline image handling in Firefox.
          if (type === "webp") {
            exportUrl = URL.createObjectURL(
              blob.slice(0, blob.size, "application/octet-stream"),
            );
          }
          download.href = exportUrl || url;
          download.download =
            (f.name.replace(/\.[^.]*$/, "") || "image") +
            "-momentum." +
            (type === "jpeg" ? "jpg" : type);
          const gain = (blob.size / f.size - 1) * 100;
          status.textContent =
            sourceSize +
            " → " +
            w +
            "×" +
            h +
            " px · " +
            type.toUpperCase() +
            " · " +
            bytes(f.size) +
            " → " +
            bytes(blob.size) +
            " (" +
            gain.toLocaleString(lang, {
              maximumFractionDigits: 1,
              signDisplay: "exceptZero",
            }) +
            " %)" +
            (type === "png" ? "" : " · " + q + "%") +
            (gain > 0
              ? t(
                  " · Larger file",
                  " · Fichier plus lourd",
                  " · Archivo más pesado",
                )
              : "");
          preview.hidden = download.hidden = false;
        } finally {
          bitmap.close();
          c.width = c.height = 0;
        }
      } catch (e) {
        if (id === revision) {
          status.textContent = "";
          alertUser(
            e instanceof RangeError
              ? limit
              : t(
                  "Cannot decode or export. Try a smaller image.",
                  "Lecture ou export impossible. Essayez une image plus petite.",
                  "No se pudo leer o exportar. Prueba una imagen más pequeña.",
                ),
          );
        }
      }
    }, 150);
  }
  file.onchange = () => {
    URL.revokeObjectURL(src);
    src = "";
    original.hidden = true;
    original.removeAttribute("src");
    update();
  };
  panel.oninput = (e) => {
    if (e.target !== file) update();
  };
  panel.ondragover = (e) => e.preventDefault();
  panel.ondrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer?.files.length) {
      file.files = e.dataTransfer.files;
      file.dispatchEvent(new Event("change"));
    }
  };
  el("#reset").onclick = () => {
    file.value = "";
    quality.value = quality.defaultValue;
    if (width) width.value = width.defaultValue;
    if (target) target.value = "";
    if (format) format.value = "jpeg";
    file.dispatchEvent(new Event("change"));
  };
  update();
}
if (tool === 3) {
  const input = el("#qr"),
    kind = el<HTMLSelectElement>("#kind"),
    extra = el("#extra"),
    canvas = el<HTMLCanvasElement>("canvas"),
    svg = el<HTMLAnchorElement>("#svg");
  let revision = 0,
    url = "";
  function payload() {
    const s = input.value.trim(),
      v = extra.value;
    const escapeWifi = (x: string) => x.replace(/[\\;,:"]/g, "\\$&");
    const escapeCard = (x: string) =>
      x.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
    switch (kind.value) {
      case "Wi-Fi":
        return (
          "WIFI:T:WPA;S:" +
          escapeWifi(input.value) +
          ";P:" +
          escapeWifi(v) +
          ";;"
        );
      case "vCard":
        return [
          "BEGIN:VCARD",
          "VERSION:3.0",
          "N:" + escapeCard(s) + ";;;;",
          "FN:" + escapeCard(s),
          "TEL:" + escapeCard(v),
          "END:VCARD",
        ].join("\r\n");
      case "tel":
        return "tel:" + s.replace(/[^+0-9]/g, "");
      case "Email":
        return "mailto:" + encodeURIComponent(s).replace("%40", "@");
      default:
        return input.value;
    }
  }
  kind.onchange = () => {
    input.value = extra.value = "";
    const wifi = kind.value === "Wi-Fi";
    extra.type = wifi ? "password" : "tel";
    el("#extra-box").hidden = !(wifi || kind.value === "vCard");
    el("#extra-label").textContent = wifi
      ? t("WPA password", "Mot de passe WPA", "Contraseña WPA")
      : t("Phone", "Téléphone", "Teléfono");
    el("#prompt").textContent = wifi
      ? "SSID"
      : kind.value === "vCard"
        ? t("Name", "Nom", "Nombre")
        : kind.selectedOptions[0].text;
    render();
  };
  async function render() {
    const id = ++revision;
    URL.revokeObjectURL(url);
    alertUser();
    canvas.hidden = download.hidden = svg.hidden = true;
    status.textContent = input.value.length + " / 1500";
    if (!input.value.trim() || (kind.value === "Wi-Fi" && !extra.value)) return;
    try {
      const qr = await import("qrcode");
      if (id !== revision) return;
      const opts = {
        width: +el("#pixels").value,
        margin: 4,
        errorCorrectionLevel: el("#level").value as "L" | "M" | "Q" | "H",
        color: { dark: el("#ink").value, light: "#ffffff" },
      };
      const data = payload();
      if (
        (kind.value === "tel" && !/^tel:\+?\d+$/.test(data)) ||
        (kind.value === "Email" &&
          !/^[^\s@]+@[^\s@]+$/.test(input.value.trim()))
      ) {
        return alertUser(
          t(
            "Check the phone number or email.",
            "Vérifiez le téléphone ou le courriel.",
            "Revisa el teléfono o el correo.",
          ),
        );
      }
      await qr.toCanvas(canvas, data, opts);
      const vector = await qr.toString(data, { ...opts, type: "svg" });
      if (id !== revision) return;
      svg.href = url = URL.createObjectURL(
        new Blob([vector], { type: "image/svg+xml" }),
      );
      download.href = canvas.toDataURL();
      download.download = "momentum-qr.png";
      canvas.hidden = download.hidden = svg.hidden = false;
      status.textContent += t(" · QR ready", " · QR prêt", " · QR listo");
    } catch {
      if (id === revision)
        alertUser(
          t(
            "Shorten the message or lower correction.",
            "Raccourcissez le message ou réduisez la correction.",
            "Acorta el mensaje o reduce la corrección.",
          ),
        );
    }
  }
  panel.oninput = (e) => {
    if (e.target !== kind) void render();
  };
  render();
}
if (tool === 4) {
  const boxes = Array.from(
    document.querySelectorAll<HTMLInputElement>(".group"),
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
    const phrase = el("#generation").value === "phrase";
    el("#char-options").hidden = phrase;
    el("#phrase-note").hidden = !phrase;
    copy.textContent = label;
    if (phrase) {
      out.value = passphrase(lang);
      return;
    }
    if (!boxes.some((b) => b.checked)) boxes[0].checked = true;

    const selected = chars
      .map((s) => (el("#exclude").checked ? s.replace(/[Il1O0o]/g, "") : s))
      .filter((_, i) => boxes[i].checked);
    boxes.forEach((b) => (b.disabled = selected.length === 1 && b.checked));
    const pool = selected.join("");
    el("#size").textContent = length.value;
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
  el("#show").onclick = () => {
    out.type = out.type === "text" ? "password" : "text";
    el("#show").setAttribute("aria-pressed", String(out.type === "text"));
  };
}
if (tool === 5 || tool === 10) {
  const input = el("#words"),
    copy = el("#copy"),
    label = copy.textContent;
  let timer = 0;
  function compute() {
    copy.disabled = false;
    const text = input.value;
    if (tool === 10) {
      el("#result").value =
        el("#mode").value === "upper"
          ? text.toLocaleUpperCase(lang)
          : el("#mode").value === "lower"
            ? text.toLocaleLowerCase(lang)
            : text
                .toLocaleLowerCase(lang)
                .replace(/(^|\s)(\p{L})/gu, (s) => s.toLocaleUpperCase(lang));
      return;
    }
    let words = 0,
      chars = 0,
      compact = 0,
      sentences = 0;
    for (const s of new Intl.Segmenter(lang, { granularity: "word" }).segment(
      text,
    ))
      if (s.isWordLike) words++;
    for (const s of new Intl.Segmenter(lang).segment(text)) {
      chars++;
      if (s.segment.trim()) compact++;
    }
    for (const s of new Intl.Segmenter(lang, {
      granularity: "sentence",
    }).segment(text))
      if (s.segment.trim()) sentences++;
    const duration = (id: string) => {
      const speed = el(id);
      return speed.value && speed.validity.valid
        ? Math.ceil(words / +speed.value)
        : "—";
    };
    const values = [
      words,
      chars,
      duration("#reading"),
      compact,
      sentences,
      text.trim() ? text.trim().split(/\n(?:[ \t]*\n)+/).length : 0,
      text ? text.split("\n").length : 0,
      duration("#speaking"),
    ];
    document
      .querySelectorAll("#metrics strong,#metrics b")
      .forEach((e, i) => (e.textContent = String(values[i])));
  }
  panel.oninput = () => {
    copy.textContent = label;
    clearTimeout(timer);
    if (input.value.length > 20000) {
      copy.disabled = true;
      timer = window.setTimeout(compute, 250);
    } else compute();
  };
  el("#reset").onclick = () => {
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  };
}
if ([4, 5, 10].includes(tool)) {
  const copy = el("#copy");
  copy.onclick = async () => {
    const out = el(tool === 4 ? "#password" : "#result");
    const value =
      tool === 5
        ? Array.from(el("#metrics").children, (x) =>
            (x as HTMLElement).innerText.replace("\n", " "),
          ).join("\n")
        : out.value;
    try {
      await navigator.clipboard.writeText(value);
      copy.textContent = t("Copied", "Copié", "Copiado");
    } catch {
      if (out) out.select();
      else window.getSelection()?.selectAllChildren(el("#metrics"));
      copy.textContent = t(
        "Copy manually",
        "Copiez manuellement",
        "Copia manualmente",
      );
    }
  };
}

if ([18, 19, 20].includes(tool)) {
  const picker = el("#documents"),
    order = el("#order"),
    run = el("#process");
  let files: File[] = [],
    worker: Worker | undefined,
    url = "",
    timer: number | undefined;
  function clearResult() {
    worker?.terminate();
    worker = undefined;
    clearTimeout(timer);
    if (url) URL.revokeObjectURL(url);
    url = "";
    download.hidden = true;
    download.removeAttribute("href");
    status.textContent = "";
    alertUser();
  }
  function render() {
    clearResult();
    const total = files.reduce((n, f) => n + f.size, 0);
    const invalid = files.length > 20 || total > 25000000;
    run.disabled = invalid || files.length < (tool === 18 ? 2 : 1);
    if (invalid)
      alertUser(
        t(
          "Selection exceeds limits.",
          "Sélection trop volumineuse.",
          "Se superan los límites.",
        ),
      );
    else if (files.length === 1 && tool === 18)
      alertUser(
        t(
          "Select at least two PDFs.",
          "Sélectionnez au moins deux PDF.",
          "Selecciona al menos dos PDF.",
        ),
      );
    order.replaceChildren();
    files.forEach((file, k) => {
      const li = document.createElement("li");
      li.className = "flex items-center gap-2 min-w-0";
      const label = document.createElement("span");
      label.style.overflowWrap = "anywhere";
      label.className = "flex-1";
      label.textContent = k + 1 + ". " + file.name + " · " + bytes(file.size);
      li.append(label);
      if (files.length > 1)
        for (const step of [-1, 1]) {
          const btn = document.createElement("button");
          btn.textContent = step < 0 ? "↑" : "↓";
          btn.setAttribute(
            "aria-label",
            (step < 0
              ? t("Move up", "Monter", "Subir")
              : t("Move down", "Descendre", "Bajar")) +
              " " +
              file.name,
          );
          btn.disabled = !files[k + step];
          btn.onclick = () => {
            files.splice(k + step, 0, ...files.splice(k, 1));
            render();
            order.children[k + step]
              .querySelector<HTMLButtonElement>("button:not(:disabled)")
              ?.focus();
          };
          li.append(btn);
        }
      order.append(li);
    });
  }
  picker.onchange = () => {
    files = Array.from(picker.files ?? []);
    render();
  };
  el("#clear").onclick = () => {
    files = [];
    picker.value = "";
    render();
  };
  run.onclick = () => {
    clearResult();
    run.disabled = true;
    status.textContent = t("Processing…", "Traitement…", "Procesando…");
    const finish = (blob?: Blob) => {
      clearResult();
      run.disabled = false;
      if (!blob) {
        alertUser(
          tool === 19
            ? t(
                "Check the JPG or PNG files (32 MP max).",
                "Vérifiez les images JPG ou PNG (32 Mpx max).",
                "Revisa las imágenes JPG o PNG (32 MP máx.).",
              )
            : t(
                "Check the PDFs (unprotected, 300 pages max).",
                "Vérifiez les PDF (sans protection, 300 pages max).",
                "Revisa los PDF (sin protección, 300 páginas máx.).",
              ),
        );
        return;
      }
      const size = files.reduce((n, f) => n + f.size, 0);
      if (tool === 20 && blob.size >= size) {
        status.textContent =
          bytes(size) +
          " · " +
          t(
            "No reduction. Keep the original.",
            "Aucun gain. Gardez l’original.",
            "Sin reducción. Conserva el original.",
          );
        return;
      }
      status.textContent = bytes(size) + " → " + bytes(blob.size);
      download.href = url = URL.createObjectURL(blob);
      download.download =
        ["merged", "images", "compressed"][tool - 18] + ".pdf";
      download.hidden = false;
    };
    try {
      worker = new Worker(new URL("./pdf.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.onmessage = (e) => finish(e.data);
      worker.onerror = () => finish();
      timer = window.setTimeout(() => finish(), 60000);
      worker.postMessage({ tool, files });
    } catch {
      finish();
    }
  };
}

if (tool === 21) {
  const input = el("#documents"),
    run = el("#process"),
    clear = el("#clear");
  function resetResult() {
    if (download.hasAttribute("href")) URL.revokeObjectURL(download.href);
    download.removeAttribute("href");
    download.hidden = true;
    status.textContent = "";
    alertUser();
  }
  input.onchange = () => {
    resetResult();
    const file = input.files?.[0];
    run.disabled = !file || file.size > 25000000;
    if (file && run.disabled)
      alertUser(t("Maximum 25 MB", "Maximum 25 Mo", "Máximo 25 MB"));
  };
  clear.onclick = () => {
    resetResult();
    input.value = "";
    run.disabled = true;
  };
  run.onclick = async () => {
    const file = input.files?.[0];
    if (!file || run.disabled) return;
    resetResult();
    run.disabled = clear.disabled = input.disabled = true;
    status.textContent = t("Reading PDF…", "Lecture du PDF…", "Leyendo PDF…");
    try {
      const { convert } = await import("./word");
      const { blob, missing } = await convert(file, (n, total) => {
        status.textContent =
          t("Page", "Page", "Página") + " " + n + " / " + total;
      });
      download.href = URL.createObjectURL(blob);
      download.download = file.name.replace(/\.pdf$/i, "") + ".docx";
      download.hidden = false;
      status.textContent = "DOCX · " + bytes(blob.size);
      if (missing.length)
        alertUser(
          t(
            "Skipped pages without text",
            "Pages sans texte ignorées",
            "Páginas omitidas sin texto",
          ) +
            " · " +
            missing.join(", "),
        );
    } catch (e) {
      status.textContent = "";
      const reason = e instanceof Error ? e.message : "";
      alertUser(
        reason === "ocr"
          ? t(
              "No text found. Use OCR first.",
              "Aucun texte détecté. Utilisez un OCR.",
              "No hay texto seleccionable. Usa OCR primero.",
            )
          : reason === "limit"
            ? t(
                "Split this PDF into shorter files.",
                "Divisez ce PDF en fichiers plus courts.",
                "Divide el PDF en archivos más pequeños.",
              )
            : t(
                "Choose a readable, unprotected PDF.",
                "Choisissez un PDF lisible et non protégé.",
                "Elige un PDF válido y sin contraseña.",
              ),
      );
    } finally {
      clear.disabled = input.disabled = false;
      run.disabled = !download.hidden;
    }
  };
}
