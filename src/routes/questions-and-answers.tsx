import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/questions-and-answers")({
  head: () =>
    seo(
      "Вопросы и ответы",
      "Ответы на вопросы о показаниях, приёме, обращениях, задолженности и домовых чатах.",
    ),
  component: FaqPage,
});
