import { createFileRoute, notFound } from "@tanstack/react-router";
import { NewsDetail } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";
import { news } from "@/lib/site-data";
export const Route = createFileRoute("/news/$id")({
  loader: ({ params }) => {
    const item = news.find((post) => post.id === params.id.replace(/\.html$/, ""));
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(
          loaderData.title,
          loaderData.excerpt,
          loaderData.image ? { image: loaderData.image } : {},
        )
      : seo("Публикация недоступна", "Новость не найдена"),
  component: Publication,
});
function Publication() {
  return <NewsDetail item={Route.useLoaderData()} />;
}
