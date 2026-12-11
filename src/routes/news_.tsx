import { createFileRoute } from "@tanstack/react-router";
import { NewsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/news_")({
  head: () => seo("Новости", "Официальные новости и объявления управляющей компании ООО «МПЖХ»."),
  component: NewsPage,
});
