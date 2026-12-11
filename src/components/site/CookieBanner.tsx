import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { canTrack, needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { metrikaHit, startMetrika } from "@/lib/metrika";
import { company } from "@/lib/site-data";

export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";
const VISITS = "Мы считаем посещения без установления личности.";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const gpc = typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  const href = useRouterState({ select: (s) => s.location.href });

  useEffect(() => {
    const sync = () => canTrack("analytics").then((ok) => ok && startMetrika());
    void sync();
    void needsAnswer(["analytics"]).then(setOpen);
    const off = onConsentChange(sync);
    const show = () => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); setOpen(true); };
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    return () => { off(); window.removeEventListener(OPEN_COOKIE_SETTINGS, show); };
  }, []);
  useEffect(() => { metrikaHit(href); }, [href]);

  useEffect(() => {
    if (!open) return;
    const box = ref.current?.parentElement;
    const others = [...document.body.children].filter((el) => el !== box && !el.contains(box ?? null)) as HTMLElement[];
    others.forEach((el) => (el.inert = true));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key === "Escape") e.preventDefault();
      if (e.key !== "Tab" || !ref.current) return;
      const items = [...ref.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => { others.forEach((el) => (el.inert = false)); document.body.style.overflow = overflow; document.removeEventListener("keydown", trap); };
  }, [open, settings]);

  if (!open) return null;
  const close = () => { setOpen(false); setSettings(false); };
  const all = (choice: "granted" | "denied") => { saveChoices({ analytics: choice }); close(); };

  return <div className="fixed inset-0 z-[100] flex items-end justify-center bg-foreground/30 p-3 sm:items-center sm:p-6">
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="cookie-title" className="w-full max-w-lg rounded-[1.75rem] bg-card p-6 shadow-soft ring-1 ring-border sm:p-7">
      <div className="mb-3 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary"><Cookie className="size-5" aria-hidden /></span><h2 id="cookie-title" className="text-xl font-semibold">{settings ? "Настройки cookie" : "Мы используем cookie"}</h2></div>
      {!settings ? <>
        <p className="mb-6 text-[15px] leading-relaxed text-muted-foreground">{VISITS} Если вы согласитесь, мы также будем учитывать клики и другие действия. Это помогает нам улучшать сайт. <a href={company.privacy} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-4">Политика конфиденциальности</a></p>
        <div className="grid grid-cols-2 gap-3"><Button variant="secondary" className="h-12 rounded-full text-base" onClick={() => all("denied")}>Отклонить все</Button><Button variant="secondary" className="h-12 rounded-full text-base" onClick={() => all("granted")}>Принять все</Button></div>
        <Button variant="ghost" className="mt-2 h-11 w-full rounded-full text-muted-foreground" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); }}>Настройки cookie</Button>
      </> : <>
        {gpc && <p className="mb-4 rounded-2xl bg-secondary p-4 text-sm">В вашем браузере включён сигнал конфиденциальности — он применяется автоматически.</p>}
        <div className="divide-y divide-border rounded-2xl bg-secondary/60 px-4">
          <div className="flex items-center justify-between gap-4 py-4"><div><p className="font-medium">Необходимые</p><p className="text-sm text-muted-foreground">Нужны для работы сайта</p></div><span className="text-sm font-medium text-muted-foreground">Всегда</span></div>
          <label className="flex items-center justify-between gap-4 py-4"><div><p className="font-medium">Аналитика</p><p className="text-sm text-muted-foreground">Аналитика, предоставляется Lovable и Яндекс Метрикой. Без согласия: {VISITS.toLowerCase()}</p></div><Switch checked={!gpc && analytics} disabled={gpc} onCheckedChange={setAnalytics} aria-label="Аналитика" /></label>
        </div>
        <Button className="mt-5 h-12 w-full rounded-full text-base" onClick={() => { saveChoices({ analytics: analytics && !gpc ? "granted" : "denied" }); close(); }}>Сохранить</Button>
      </>}
    </div>
  </div>;
}
