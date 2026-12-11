import { Link } from "@tanstack/react-router";
import { Building2, Home, Phone } from "lucide-react";
import { MaxLogo } from "./MaxLogo";

const cls =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[12px] font-medium text-muted-foreground";
const active = { className: "text-primary" };

export function BottomNav() {
  return (
    <nav
      aria-label="Быстрая навигация"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="flex">
        <li className="flex flex-1">
          <Link to="/" activeOptions={{ exact: true }} className={cls} activeProps={active}>
            <Home className="size-6" aria-hidden />
            Главная
          </Link>
        </li>
        <li className="flex flex-1">
          <Link to="/documents/informatsiya-o-domakh" className={cls} activeProps={active}>
            <Building2 className="size-6" aria-hidden />
            Мой дом
          </Link>
        </li>
        <li className="flex flex-1">
          <Link to="/max" className={cls} activeProps={active}>
            <MaxLogo className="size-6" />
            MAX
          </Link>
        </li>
        <li className="flex flex-1">
          <Link to="/contacts" className={cls} activeProps={active}>
            <Phone className="size-6" aria-hidden />
            Контакты
          </Link>
        </li>
      </ul>
    </nav>
  );
}
