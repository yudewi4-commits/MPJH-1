import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PageShell, Section } from "@/components/site/PageShell";
import { DocList } from "@/components/site/DocList";
import { NewsCards } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";
import { searchSite } from "@/lib/content-search";
export const Route = createFileRoute("/search")({
  validateSearch: (input: Record<string, unknown>): { q: string } => ({
    q: typeof input["q"] === "string" ? input["q"] : "",
  }),
  head: () =>
    seo("Поиск по сайту", "Поиск информации для жителей, документов и новостей ООО «МПЖХ»."),
  component: SearchPage,
});
function SearchPage() {
  const { q } = Route.useSearch();
  const [query, setQuery] = useState(q);
  const navigate = useNavigate();
  const results = searchSite(q);
  const total = results.pages.length + results.docs.length + results.posts.length;
  useEffect(() => setQuery(q), [q]);
  return (
    <PageShell title="Поиск по сайту" crumbs={[{ label: "Поиск" }]}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate({ to: "/search", search: { q: query.trim() } });
        }}
        className="mb-8 flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="results-query" className="sr-only">
          Поисковый запрос
        </label>
        <input
          id="results-query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Тарифы, показания, контакты…"
          className="h-12 min-w-0 flex-1 rounded-lg border border-input bg-card px-4"
        />
        <Button type="submit" className="h-12 px-6">
          <Search />
          Найти
        </Button>
      </form>
      {!q ? (
        <p className="text-muted-foreground">
          Введите запрос для поиска по разделам, документам и новостям.
        </p>
      ) : (
        <>
          <p className="mb-8 text-muted-foreground" aria-live="polite">
            По запросу «{q}» найдено: {total}
          </p>
          {results.pages.length > 0 && (
            <Section title="Разделы сайта">
              <ul className="divide-y divide-border">
                {results.pages.map((page) => (
                  <li key={page.to} className="py-4">
                    <Link to={page.to} className="text-lg font-semibold text-primary">
                      {page.title}
                    </Link>
                    <p className="mt-1 text-muted-foreground">{page.description}</p>
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {results.docs.length > 0 && (
            <Section title="Документы">
              <DocList docs={results.docs} showCategory />
            </Section>
          )}
          {results.posts.length > 0 && (
            <Section title="Новости">
              <NewsCards items={results.posts} />
            </Section>
          )}
          {total === 0 && (
            <p>Ничего не найдено. Попробуйте сократить запрос или изменить формулировку.</p>
          )}
        </>
      )}
    </PageShell>
  );
}
