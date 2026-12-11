import { createFileRoute } from "@tanstack/react-router";
import { GeneralPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/documents_/general-information")({
  head: () =>
    seo(
      "Общая информация",
      "Лицензия, договор управления и планы подготовки к отопительному периоду ООО «МПЖХ».",
    ),
  component: GeneralPage,
});
