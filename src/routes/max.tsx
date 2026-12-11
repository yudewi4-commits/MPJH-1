import { createFileRoute } from "@tanstack/react-router";
import { MaxPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/max")({
  head: () =>
    seo("Домовые чаты MAX", "Найдите настоящий домовой чат MAX по адресу дома в Волжском."),
  component: MaxPage,
});
