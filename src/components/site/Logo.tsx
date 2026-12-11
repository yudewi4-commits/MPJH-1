import { Link } from "@tanstack/react-router";
import companyLogo from "@/assets/company-logo-mp-zhkh.png.asset.json";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="group flex shrink-0 flex-col items-start gap-1.5" aria-label="ООО «МПЖХ» — на главную">
      <span className={inverted ? "inline-flex rounded-xl bg-card px-3 py-2" : "inline-flex"}>
        <img src={companyLogo.url} alt="МПЖХ" width={1236} height={394} className="h-auto w-[132px] object-contain sm:w-[144px]" />
      </span>
      <span className={`text-[10px] sm:text-xs ${inverted ? "text-ink-foreground/75" : "text-muted-foreground"}`}>Управляющая компания · Волжский</span>
    </Link>
  );
}
