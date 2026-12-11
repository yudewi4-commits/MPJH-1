import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo("О компании", "Деятельность и руководство управляющей компании ООО «МПЖХ» в Волжском."),
  component: AboutPage,
});
