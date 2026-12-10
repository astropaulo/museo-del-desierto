type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

type LoadPlan = {
  visible: string[];
  upcoming?: string[];
  background?: string[];
};

export const mobileGallery = "(max-width: 767px), (pointer: coarse)";

export function createPhotoLoader(onReady: (src: string) => void) {
  const loaded = new Set<string>();
  const failed = new Set<string>();
  const active = new Map<string, HTMLImageElement>();
  let plan: LoadPlan = { visible: [] };
  let enabled = false;
  let nextPrefetch: number | undefined;

  const connection = () => (navigator as Navigator & { connection?: Connection }).connection;
  const canLoad = () => enabled && navigator.onLine && !document.hidden;
  const available = (src: string) => !loaded.has(src) && !active.has(src) && !failed.has(src);

  function load(src: string, priority: "high" | "auto" | "low") {
    const image = new window.Image();
    active.set(src, image);
    image.decoding = "async";
    image.fetchPriority = priority;

    const finish = (success: boolean) => {
      if (active.get(src) !== image) return;
      active.delete(src);
      if (success) {
        loaded.add(src);
        onReady(src);
      } else {
        failed.add(src);
      }
      pump();
    };

    image.onload = () => {
      if (typeof image.decode === "function") void image.decode().then(() => finish(true), () => finish(false));
      else finish(true);
    };
    image.onerror = () => finish(false);
    image.src = src;
  }

  function pump() {
    window.clearTimeout(nextPrefetch);
    if (!canLoad()) return;

    const network = connection();
    const limited = network?.saveData || ["slow-2g", "2g", "3g"].includes(network?.effectiveType ?? "");
    const maxActive = limited || window.matchMedia(mobileGallery).matches ? 2 : 4;

    for (const [sources, priority] of [[plan.visible, "high"], [plan.upcoming ?? [], "auto"]] as const) {
      for (const src of sources) {
        if (active.size >= maxActive) return;
        if (available(src)) load(src, priority);
      }
    }

    if (limited || active.size) return;
    const next = plan.background?.find(available);
    if (next) {
      // A scroll or a pending gallery request takes priority over speculative downloads.
      nextPrefetch = window.setTimeout(() => {
        if (canLoad()) load(next, "low");
      }, 600);
    }
  }

  return {
    setPlan(next: LoadPlan) {
      const requested = new Set([...next.visible, ...(next.upcoming ?? []), ...(next.background ?? [])]);
      for (const src of failed) {
        if (!requested.has(src)) failed.delete(src);
      }
      plan = next;
      pump();
    },
    connect() {
      enabled = true;
      const network = connection();
      const reconnect = () => {
        failed.clear();
        pump();
      };
      window.addEventListener("online", reconnect);
      window.addEventListener("offline", pump);
      document.addEventListener("visibilitychange", pump);
      network?.addEventListener("change", pump);
      pump();

      return () => {
        enabled = false;
        window.clearTimeout(nextPrefetch);
        window.removeEventListener("online", reconnect);
        window.removeEventListener("offline", pump);
        document.removeEventListener("visibilitychange", pump);
        network?.removeEventListener("change", pump);
        for (const image of active.values()) {
          image.onload = null;
          image.onerror = null;
          image.removeAttribute("src");
        }
        active.clear();
      };
    }
  };
}
