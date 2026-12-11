import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { To } from "./nav";

export type Crumb = { label: string; to?: To };

export function PageShell({
  title,
  lead,
  crumbs,
  children,
  aside,
}: {
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <>
      <div className="border-b border-border bg-card">
        <div className="container-site py-8 md:py-10">
          <nav aria-label="Хлебные крошки">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary hover:underline">
                  Главная
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-primary hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-foreground">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold md:text-[42px] md:leading-[1.1]">
            {title}
          </h1>
          {lead && <div className="mt-3 max-w-3xl text-lg text-muted-foreground">{lead}</div>}
        </div>
      </div>
      <div
        className={`container-site py-10 ${aside ? "grid gap-10 lg:grid-cols-[1fr_340px]" : ""}`}
      >
        <div className="min-w-0">{children}</div>
        {aside && <aside className="space-y-4">{aside}</aside>}
      </div>
    </>
  );
}

export function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
