import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Building2, Check, ExternalLink, Loader2, MapPin, RotateCcw, Search, SearchX, X } from "lucide-react";
import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { getHouseChats } from "@/lib/max-chats.functions";
import { maxJoinUrl, searchChats, shortAddress, type HouseChat } from "@/lib/max-search";
import { company, ORIGIN } from "@/lib/site-data";
import { MaxLogo } from "./MaxLogo";
import step1 from "@/assets/max-step-1.jpg";
import step2 from "@/assets/max-step-2.jpg";
import step3 from "@/assets/max-step-3.jpg";

export const houseChatsQuery = { queryKey: ["house-chats"], queryFn: () => getHouseChats(), staleTime: 1000 * 60 * 30, retry: 1 };

export function MaxSteps({ compact = false }: { compact?: boolean }) {
  const steps = [
    ["Установите MAX", "Скачайте приложение MAX в магазине приложений вашего телефона и войдите по номеру телефона.", step1, "Телефон, на который скачивается приложение MAX"],
    ["Найдите свой дом", "Введите улицу и номер дома в поле поиска на сайте и выберите адрес из списка.", step2, "Человек наводит камеру телефона на код с сайта"],
    ["Вступите в чат", "Нажмите «Открыть чат в MAX» — приложение откроет чат вашего дома, останется нажать «Вступить в чат».", step3, "Палец почти касается кнопки «Вступить в чат» на телефоне"],
  ] as const;
  if (compact) return <ol className="grid gap-3">{steps.map(([t, d], i) => <li key={t} className="flex gap-3 rounded-2xl bg-card p-4 shadow-soft"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">{i + 1}</span><span><span className="block font-semibold">{t}</span><span className="mt-0.5 block text-[15px] text-muted-foreground">{d}</span></span></li>)}</ol>;
  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {steps.map(([t, d, img, alt], i) => (
        <li key={t} className="overflow-hidden rounded-3xl bg-card shadow-soft">
          <div className="relative aspect-[4/3] overflow-hidden bg-max-soft"><img src={img} alt={alt} width={1024} height={768} loading="lazy" className="h-full w-full object-cover" /><span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-card font-display text-lg font-bold text-max shadow-soft">{i + 1}</span></div>
          <div className="p-5"><span className="block text-lg font-semibold">{t}</span><span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">{d}</span></div>
        </li>
      ))}
    </ol>
  );
}

export function MaxSearch({ size = "lg" }: { size?: "lg" | "md" }) {
  const listId = useId();
  const { data, isLoading, isError, refetch, isFetching } = useQuery(houseChatsQuery);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<HouseChat | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const suggestions = useMemo(() => (data ? searchChats(data, query) : []), [data, query]);

  const choose = (h: HouseChat) => {
    setPicked(h); setQuery(shortAddress(h.address)); setOpen(false); setSubmitted(true);
  };
  const submit = () => {
    setSubmitted(true); setOpen(false);
    const only = suggestions[0];
    if (suggestions.length === 1 && only) choose(only);
    else setPicked(null);
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, suggestions.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); const current = suggestions[active]; if (open && current) choose(current); else submit(); }
    else if (e.key === "Escape") setOpen(false);
  };
  const reset = () => { setQuery(""); setPicked(null); setSubmitted(false); setOpen(false); setActive(0); document.getElementById(`${listId}-input`)?.focus(); };

  const h = size === "lg" ? "h-14 text-[17px]" : "h-12 text-base";
  const showNotFound = submitted && !picked && query.trim().length > 0 && !isLoading && !isError && suggestions.length === 0;
  const showMany = submitted && !picked && suggestions.length > 1;

  return (
    <div className="space-y-3">
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={`${listId}-input`} className="sr-only">Адрес вашего дома</label>
          <MapPin className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id={`${listId}-input`} role="combobox" aria-expanded={open && suggestions.length > 0} aria-controls={listId} aria-autocomplete="list"
            aria-activedescendant={open && suggestions[active] ? `${listId}-${active}` : undefined}
            value={query} autoComplete="off" placeholder="Например: Мира 12"
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); setPicked(null); setSubmitted(false); }}
            onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} onKeyDown={onKey}
            className={`${h} w-full rounded-2xl border-2 border-input bg-card pl-12 pr-11 placeholder:text-muted-foreground focus:border-primary focus:outline-none`}
          />
          {query && <Button type="button" variant="ghost" onClick={reset} aria-label="Очистить" title="Очистить адрес" className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-transparent text-muted-foreground shadow-none hover:bg-secondary hover:text-foreground"><X className="size-4" /></Button>}
          {open && query.trim() && suggestions.length > 0 && (
            <ul id={listId} role="listbox" className="absolute inset-x-0 top-full z-30 mt-1 max-h-80 animate-rise overflow-auto rounded-2xl border border-border bg-popover p-1.5 shadow-soft">
              {suggestions.map((s, i) => (
                <li key={s.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}
                  onMouseDown={(e) => { e.preventDefault(); choose(s); }} onMouseEnter={() => setActive(i)}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-3 ${i === active ? "bg-accent" : ""}`}>
                  <Building2 className="size-5 shrink-0 text-primary" aria-hidden /> <span className="text-[16px]">{shortAddress(s.address)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Button type="submit" disabled={isLoading}
          className={`${h} whitespace-normal inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-70`}>
          {isLoading ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Search className="size-5" aria-hidden />}
          Найти свой домовой чат
        </Button>
      </form>

      <div aria-live="polite">
        {isLoading && <p className="flex items-center gap-2 text-[15px] text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Загружаем список домов…</p>}
        {isError && (
          <div className="flex flex-col gap-3 rounded-2xl border border-destructive/40 bg-card p-4 sm:flex-row sm:items-center">
            <AlertTriangle className="size-6 shrink-0 text-destructive" aria-hidden />
            <p className="flex-1 text-[15px]"><b>Не удалось загрузить список домовых чатов.</b> Проверьте интернет и повторите попытку или воспользуйтесь поиском на действующем сайте.</p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => refetch()} className="inline-flex h-11 items-center gap-2 rounded-2xl border border-border px-4 font-medium hover:bg-accent">
                <RotateCcw className={`size-4 ${isFetching ? "animate-spin" : ""}`} /> Повторить
              </Button>
              <a href={`${ORIGIN}/max/`} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-2xl bg-primary px-4 font-medium text-primary-foreground">мпжх.рф/max <ExternalLink className="size-4" /></a>
            </div>
          </div>
        )}
        {picked && (
          <div className="flex animate-rise flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft sm:flex-row sm:items-center">
            <MaxLogo className="size-12 shrink-0" />
            <div className="flex-1">
              <p className="mb-1 flex items-center gap-1.5 text-sm font-medium text-muted-foreground"><Check className="size-4 text-max" /> Домовой чат найден</p>
              <p className="font-display text-xl font-semibold">{shortAddress(picked.address)}</p>
              <p className="text-[15px] text-muted-foreground">Откроется приложение MAX. Если оно не установлено — сначала установите его.</p>
            </div>
            <Button asChild variant="secondary" className="h-12 rounded-full px-5 font-semibold">
            <a href={maxJoinUrl(picked.id)} target="_blank" rel="noreferrer">
              Открыть чат в MAX <ArrowRight className="size-5" />
            </a>
            </Button>
          </div>
        )}
        {showMany && <p className="text-[15px] text-muted-foreground">Найдено несколько домов — выберите свой адрес из списка подсказок.</p>}
        {showNotFound && (
          <div className="flex animate-rise flex-col gap-3 rounded-2xl border border-notice-border bg-notice p-5 text-notice-foreground sm:flex-row">
            <SearchX className="size-6 shrink-0" aria-hidden />
            <div className="text-[15px]">
              <p className="font-semibold">Чат для этого адреса не найден</p>
              <p className="mt-1">Проверьте написание: достаточно названия улицы и номера дома, например «Дружбы 7». Если ваш дом обслуживает ООО «МПЖХ», а чата нет — позвоните нам: <a className="whitespace-nowrap font-semibold underline" href={company.phoneHref}>{company.phone}</a>.</p>
              <p className="mt-2"><Link to="/documents/informatsiya-o-domakh" className="font-semibold underline">Посмотреть список домов компании</Link></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
