import { createFileRoute } from "@tanstack/react-router";
import { ReadingsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/pokazaniya")({
  head: () =>
    seo(
      "Передача показаний",
      "Все способы передачи показаний счётчиков с 23 по 25 число: онлайн, телефоны и адреса ящиков.",
    ),
  component: ReadingsPage,
});
