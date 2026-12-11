import { createFileRoute } from "@tanstack/react-router";
import { UsefulPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/useful-info")({
  head: () =>
    seo(
      "Полезная информация",
      "Законы, постановления и положения о жилищно-коммунальном хозяйстве.",
    ),
  component: UsefulPage,
});
