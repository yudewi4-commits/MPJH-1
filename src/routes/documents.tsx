import { createFileRoute } from "@tanstack/react-router";
import { DocumentsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/documents")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => (typeof search["category"] === "string" ? { category: search["category"] } : {}),
  head: () => seo("Документы и отчётность", "Официальные документы управляющей компании: поиск, категории, годы и скачивание."),
  component: DocumentsPage,
});
