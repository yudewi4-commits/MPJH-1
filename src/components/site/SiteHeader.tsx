import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Eye, Menu, Phone, Search } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { company } from "@/lib/site-data";
import { Logo } from "./Logo";
import { MaxLogo } from "./MaxLogo";
import { mainNav, type NavItem } from "./nav";
import { useVisionMode } from "./a11y";

function SearchBox({ onDone, autoFocus }: { onDone?: () => void; autoFocus?: boolean }) {
  const inputId = useId();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/search", search: { q: q.trim() } });
    onDone?.();
  };
  return (
    <form role="search" onSubmit={submit} className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Поиск по сайту
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <input
        id={inputId}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoFocus={autoFocus}
        placeholder="Поиск: тарифы, показания, адрес…"
        className="h-11 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-[15px] placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </form>
  );
}

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) =>
      ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Button
        type="button"
        variant="ghost"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 items-center gap-1 rounded-none bg-transparent px-3 text-[15px] font-medium text-foreground/85 shadow-none transition-colors hover:bg-transparent hover:text-primary"
      >
        {item.label}
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </Button>
      {open && (
        <div className="absolute left-0 top-full z-50 w-72 animate-rise pt-1">
          <ul className="rounded-xl border border-border bg-popover p-2 shadow-soft">
            {item.children?.map((c) => (
              <li key={c.to + c.label}>
                <Link
                  to={c.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 hover:bg-accent focus-visible:bg-accent"
                >
                  <span className="block text-[15px] font-medium">{c.label}</span>
                  {c.hint && <span className="block text-sm text-muted-foreground">{c.hint}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function SiteHeader() {
  const vision = useVisionMode();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Перейти к содержимому
      </a>
      <div className="container-site flex h-16 items-center gap-4 xl:h-[72px]">
        <Logo />
        <div className="ml-auto hidden max-w-sm flex-1 xl:block">
          <SearchBox />
        </div>
        <a
          href={company.phoneHref}
          className="ml-auto hidden items-center gap-2 font-display text-[17px] font-semibold text-foreground hover:text-primary md:flex xl:ml-0"
        >
          <Phone className="size-4 text-primary" aria-hidden /> {company.phone}
        </a>
        <Button
          type="button"
          variant="outline"
          onClick={vision.toggle}
          aria-pressed={vision.on}
          className={`hidden h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium shadow-none transition-colors md:flex ${
            vision.on
              ? "border-primary bg-primary-soft text-primary hover:bg-primary-soft/80 hover:text-primary"
              : "border-border bg-card text-foreground hover:border-primary hover:bg-primary-soft/50 hover:text-primary"
          }`}
        >
          <Eye className="size-4" aria-hidden /> {vision.on ? "Обычная версия" : "Для слабовидящих"}
        </Button>
        <div className="ml-auto flex items-center gap-1 md:ml-0 xl:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Поиск по сайту"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-lg text-foreground hover:bg-accent hover:text-foreground"
          >
            <Search className="size-5" />
          </Button>
          <a
            href={company.phoneHref}
            aria-label={`Позвонить ${company.phone}`}
            className="grid size-11 place-items-center rounded-lg text-foreground hover:bg-accent md:hidden"
          >
            <Phone className="size-5" />
          </a>
          <Button
            type="button"
            aria-label="Открыть меню"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
            className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>
      {searchOpen && (
        <div className="container-site pb-3 xl:hidden">
          <SearchBox autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      )}

      <nav aria-label="Основное меню" className="hidden border-t border-border xl:block">
        <ul className="container-site flex items-center gap-0.5">
          {mainNav.map((item) =>
            item.children ? (
              <Dropdown key={item.label} item={item} />
            ) : (
              <li key={item.label}>
                {item.to === "/max" ? (
                  <Link
                    to="/max"
                    className="mx-1 flex h-9 items-center gap-2 rounded-full bg-primary-soft px-3 text-[15px] font-semibold text-primary hover:bg-accent"
                    activeProps={{ className: "ring-2 ring-primary/40" }}
                  >
                    <MaxLogo className="size-5" /> {item.label}
                  </Link>
                ) : (
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    className="flex h-12 items-center px-3 text-[15px] font-medium text-foreground/85 transition-colors hover:text-primary"
                    activeProps={{
                      className: "text-primary shadow-[inset_0_-2px_0_var(--color-primary)]",
                    }}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ),
          )}
        </ul>
      </nav>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent className="w-full max-w-sm overflow-y-auto p-0" aria-describedby={undefined}>
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <SheetTitle>Меню</SheetTitle>
          </div>
          <div className="space-y-3 p-4">
            <Link
              to="/max"
              onClick={() => setMenu(false)}
              className="flex items-center gap-3 rounded-xl bg-primary-soft p-3 font-semibold text-primary"
            >
              <MaxLogo className="size-9" /> Найти домовой чат MAX
            </Link>
            <nav aria-label="Мобильное меню">
              <ul className="divide-y divide-border">
                {mainNav
                  .filter((i) => i.to !== "/max")
                  .map((item) => (
                    <li key={item.label} className="py-1">
                      <Link
                        to={item.to}
                        onClick={() => setMenu(false)}
                        className="flex min-h-12 items-center text-[17px] font-semibold"
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <ul className="mb-2 ml-1 border-l-2 border-border pl-3">
                          {item.children
                            .filter((c) => c.to !== item.to)
                            .map((c) => (
                              <li key={c.label}>
                                <Link
                                  to={c.to}
                                  onClick={() => setMenu(false)}
                                  className="flex min-h-11 items-center text-[16px] text-muted-foreground"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      )}
                    </li>
                  ))}
              </ul>
            </nav>
            <Button
              type="button"
              variant="outline"
              onClick={vision.toggle}
              aria-pressed={vision.on}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card font-medium text-foreground shadow-none hover:border-primary hover:bg-primary-soft/50 hover:text-primary"
            >
              <Eye className="size-5" /> {vision.on ? "Обычная версия" : "Версия для слабовидящих"}
            </Button>
            <a
              href={company.phoneHref}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground"
            >
              <Phone className="size-5" /> {company.phone}
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
