import { Download, ExternalLink, FileSpreadsheet, FileText, Link2 } from "lucide-react";
import { docCategories, file, formatDate, type Doc } from "@/lib/site-data";

const icon = (ext: string) =>
  ext === "xls" ? FileSpreadsheet : ext === "ссылка" ? Link2 : FileText;

export function DocList({ docs, showCategory = false }: { docs: Doc[]; showCategory?: boolean }) {
  if (docs.length === 0)
    return (
      <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
        Документы не найдены. Измените условия поиска.
      </p>
    );
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
      {docs.map((d) => {
        const Icon = icon(d.ext);
        const external = d.ext === "ссылка";
        return (
          <li key={d.url}>
            <a
              href={file(d.url)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-4 p-4 transition-colors hover:bg-accent/50 md:items-center md:px-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium leading-snug group-hover:text-primary">
                  {d.title}
                </span>
                <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted-foreground">
                  <time dateTime={d.date}>{formatDate(d.date)}</time>
                  <span className="uppercase">
                    {d.ext}
                    {d.size ? `, ${d.size}` : ""}
                  </span>
                  {showCategory && <span>{docCategories[d.category]}</span>}
                </span>
                {d.note && (
                  <span className="mt-1 block text-sm text-muted-foreground">{d.note}</span>
                )}
              </span>
              <span className="hidden items-center gap-1.5 text-sm font-medium text-primary sm:flex">
                {external ? (
                  <>
                    Открыть <ExternalLink className="size-4" />
                  </>
                ) : (
                  <>
                    Скачать <Download className="size-4" />
                  </>
                )}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
