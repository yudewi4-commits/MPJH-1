import { createFileRoute } from "@tanstack/react-router";
import { DocumentsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/documents")({
  head: () =>
    seo(
      "Документы и отчётность",
      "Официальные документы управляющей компании: поиск, категории, годы и скачивание.",
    ),
  component: DocumentsPage,
});
