import { createFileRoute } from "@tanstack/react-router";
import { TariffsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/documents_/tarify-na-kommunalnye-resursy-i-normativy")({
  head: () =>
    seo(
      "Тарифы и нормативы",
      "Текущие тарифы на коммунальные ресурсы в Волжском и архив официальных документов.",
    ),
  component: TariffsPage,
});
