// Yandex Metrika. Paste the counter number here when it is issued; nothing loads while it is empty.
export const YANDEX_METRIKA_ID = "";

type Ym = ((id: number, action: string, ...args: unknown[]) => void) & { a?: unknown[]; l?: number };
let started = false;

export function startMetrika() {
  const id = Number(YANDEX_METRIKA_ID);
  if (started || !id || typeof window === "undefined") return;
  started = true;
  const w = window as unknown as { ym?: Ym };
  const ym: Ym = w.ym ?? (((...args: unknown[]) => { (ym.a ??= []).push(args); }) as Ym);
  ym.l = Date.now();
  w.ym = ym;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(s);
  ym(id, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
}

export function metrikaHit(url: string) {
  const id = Number(YANDEX_METRIKA_ID);
  const ym = (window as unknown as { ym?: Ym }).ym;
  if (started && id && ym) ym(id, "hit", url);
}
