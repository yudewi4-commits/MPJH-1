import { Link } from "@tanstack/react-router";

/** Фирменный знак: на действующем сайте логотип — шрифтовая надпись «ООО «МПЖХ»». */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="ООО «МПЖХ» — на главную">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary font-display text-[15px] font-bold tracking-tight text-primary-foreground">
        МП
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-[17px] font-bold ${inverted ? "text-ink-foreground" : "text-foreground"}`}
        >
          ООО <span className={inverted ? "text-primary-soft" : "text-primary"}>«МПЖХ»</span>
        </span>
        <span
          className={`block text-xs ${inverted ? "text-ink-foreground/75" : "text-muted-foreground"}`}
        >
          Управляющая компания, г. Волжский
        </span>
      </span>
    </Link>
  );
}
