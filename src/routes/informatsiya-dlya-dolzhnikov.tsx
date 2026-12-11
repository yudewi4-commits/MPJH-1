import { createFileRoute } from "@tanstack/react-router";
import { DebtorsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/informatsiya-dlya-dolzhnikov")({
  head: () =>
    seo(
      "Информация для должников",
      "Документы для дистанционного оформления рассрочки и контакты отдела задолженности.",
    ),
  component: DebtorsPage,
});
