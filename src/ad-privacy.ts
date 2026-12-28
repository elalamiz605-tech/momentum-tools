// Coordinate the two interfaces only. The CMP owns advertising choices.
// Never copy a TC string, infer analytics consent, or request an ad here.
type Notice = {
  gdprApplies?: boolean;
  cmpStatus?: string;
  eventStatus?: string;
};
type GooglePrivacy = {
  showRevocationMessage?: () => void;
  callbackQueue?: Array<{ CONSENT_API_READY: () => void }>;
};
type Host = Window & {
  __tcfapi?: (
    command: "addEventListener",
    version: 2,
    listener: (data: Notice | null, ok: boolean) => void,
  ) => void;
  googlefc?: GooglePrivacy;
};

export function coordinatePrivacy(closeAnalytics: () => void, resume: () => void) {
  const host = window as Host;
  const settings = document.getElementById("ad-settings") as HTMLButtonElement;
  let ownsPrompt = false;
  let showing = false;
  let subscribed = false;

  function refresh() {
    settings.hidden = !ownsPrompt || typeof host.googlefc?.showRevocationMessage !== "function";
    settings.disabled = showing;
  }

  function connect() {
    refresh();
    if (subscribed || typeof host.__tcfapi !== "function") return;
    subscribed = true;
    ownsPrompt = true;
    closeAnalytics();
    try {
      host.__tcfapi("addEventListener", 2, (data, ok) => {
        if (!ok || !data || data.cmpStatus === "error") {
          showing = false;
          refresh();
          return;
        }
        // Never stack a second automatic prompt after a CMP decision.
        showing = data.eventStatus === "cmpuishown";
        ownsPrompt = showing || data.gdprApplies !== false;
        if (showing) closeAnalytics();
        if (!ownsPrompt) queueMicrotask(resume);
        refresh();
      });
    } catch {
      subscribed = false;
      showing = false;
    }
  }

  settings.onclick = () => {
    if (!ownsPrompt || showing || !host.googlefc?.showRevocationMessage) return;
    closeAnalytics();
    host.googlefc.showRevocationMessage();
  };
  // A preloaded TCF stub can be waiting for its first callback.
  ownsPrompt = typeof host.__tcfapi === "function" || !!host.googlefc?.callbackQueue;
  connect();
  host.googlefc?.callbackQueue?.push({ CONSENT_API_READY: connect });
  window.addEventListener("load", connect, { once: true });
  return {
    autoPrompt: () => !ownsPrompt,
    canOpen: () => !showing,
  };
}
