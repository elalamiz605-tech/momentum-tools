import { coordinatePrivacy } from "./ad-privacy";
const id = "G-YDRHS356JV",
  key = "momentum.analytics.v1",
  seconds = 180 * 86400;
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
const get = (s: string) => document.getElementById(s)!;
const { path, id: tool } = get("cookies").dataset;
const choices = get("choices"),
  manage = get("manage");
let initialized = false,
  used = false,
  timer: number;
let tag: ((...args: unknown[]) => void) | undefined;
function openSettings(show: boolean) {
  choices.hidden = !show;
  manage.setAttribute("aria-expanded", String(show));
}
function start(remaining: number) {
  if (tag) return;
  const w = window as Window & {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  };
  Reflect.set(window, "ga-disable-" + id, false);
  w.dataLayer ??= [];
  tag = w.gtag ??= function () {
    w.dataLayer!.push(arguments);
  };
  if (!initialized) tag("consent", "default", denied);
  tag("consent", "update", { ...denied, analytics_storage: "granted" });
  if (initialized) return;
  initialized = true;
  const preview = location.hostname.endsWith(".momentum-tools.pages.dev");
  tag("js", new Date());
  tag("config", id, {
    // Static pages use only the initial GA4 config view, once per document.
    send_page_view: true,
    page_location: location.origin + path,
    ...(preview && new URLSearchParams(location.search).get("ga_debug") === "1"
      ? { debug_mode: true }
      : {}),
    page_title: path,
    page_referrer: "",
    cookie_domain: "none",
    cookie_path: "/",
    cookie_expires: Math.max(1, Math.floor(remaining / 1000)),
    cookie_update: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false,
  });
  const script = document.createElement("script");
  script.referrerPolicy = "no-referrer";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  script.onload = clearIfDenied;
  script.onerror = () => console.warn("GA4: gtag.js failed to load");
  document.head.append(script);
}
const gaCookies = ["_ga", "_ga_" + id.slice(2)];
function clearIfDenied() {
  if (tag) return;
  const visible = new Set(
    document.cookie.split("; ").map((pair) => pair.split("=")[0]),
  );
  const names = gaCookies.filter((name) => visible.has(name));
  if (!names.length) return;

  // Domain cookies and host-only cookies may coexist. Never target pages.dev.
  const host = location.hostname;
  const scopes = ["", "; Domain=" + host];
  for (const parent of ["momentum-tools.pages.dev", "momentum-habits.com"]) {
    if (host.endsWith("." + parent)) scopes.push("; Domain=" + parent);
  }
  // Match directory cookies with and without the trailing slash.
  const paths = new Set(["/", "/fr", "/fr/", "/es", "/es/"]);
  let prefix = "";
  for (const segment of location.pathname.split("/").filter(Boolean)) {
    if (!/^[a-z0-9-]+$/i.test(segment)) break;
    prefix += "/" + segment;
    paths.add(prefix);
    paths.add(prefix + "/");
  }
  for (const name of names)
    for (const scope of scopes)
      for (const cookiePath of paths)
        document.cookie =
          name +
          "=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=" +
          cookiePath +
          scope +
          (location.protocol === "https:" ? "; Secure" : "");
}

// A tag requested before withdrawal may finish loading afterwards.
if (typeof cookieStore !== "undefined") {
  cookieStore.addEventListener("change", (event) => {
    if (
      initialized &&
      event.changed.some((c) => gaCookies.includes(c.name ?? ""))
    )
      clearIfDenied();
  });
}
function stop() {
  Reflect.set(window, "ga-disable-" + id, true);
  if (tag) {
    const revoke = tag;
    tag = undefined;
    revoke("consent", "update", denied);
    for (const delay of [0, 250, 1500, 4000])
      window.setTimeout(clearIfDenied, delay);
  }
  clearIfDenied();
}
function sync() {
  clearTimeout(timer);
  let choice, until;
  try {
    ({ choice, until } = JSON.parse(localStorage.getItem(key) || "null"));
  } catch {}
  const left = until - Date.now();
  const valid =
    typeof choice === "boolean" &&
    Number.isFinite(until) &&
    left > 0 &&
    left <= seconds * 1000;
  if (!valid && until !== undefined) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
  openSettings(!valid && privacy.autoPrompt());
  if (valid) timer = window.setTimeout(sync, Math.min(left, 2e9));
  if (valid && choice) start(left);
  else stop();
}
function save(choice: boolean) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ choice, until: Date.now() + seconds * 1000 }),
    );
  } catch {
    stop();
    openSettings(false);
    return;
  }
  sync();
  manage.focus({ preventScroll: true });
}
const privacy = coordinatePrivacy(() => openSettings(false), sync);
manage.onclick = () => {
  if (!privacy.canOpen()) return;
  openSettings(true);
  get("deny").focus();
};
get("deny").onclick = () => save(false);
get("allow").onclick = () => save(true);
window.addEventListener("storage", (e) => {
  if (!e.key || e.key === key) sync();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) sync();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && choices.hidden) sync();
});
function useTool() {
  if (!tool || used || !tag) return;
  used = true;
  tag("event", "tool_use", { send_to: id, tool_id: tool });
}
const panel = document.querySelector(".panel");
panel?.addEventListener("change", (e) => {
  const field = e.target;
  if (
    field instanceof HTMLInputElement &&
    field.type === "file" &&
    field.files?.length
  )
    useTool();
});
panel?.addEventListener("input", (e) => {
  if (
    e.isTrusted &&
    (e.target as Element).matches(
      "#words, [data-tool='3'] :is(input,textarea,select), [data-tool='4'] input",
    )
  )
    useTool();
});
panel?.addEventListener("drop", (e) => {
  if ((e as DragEvent).dataTransfer?.files.length) useTool();
});
panel?.addEventListener("click", (e) => {
  if ((e.target as Element).closest("#generate,#copy,#download,#svg"))
    useTool();
});
sync();
