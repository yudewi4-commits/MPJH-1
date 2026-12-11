import { createFileRoute } from "@tanstack/react-router";
import { HousesPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/documents_/informatsiya-o-domakh")({
  head: () =>
    seo("Наши дома", "Найдите свой дом в списке многоквартирных домов под управлением ООО «МПЖХ»."),
  component: HousesPage,
});
