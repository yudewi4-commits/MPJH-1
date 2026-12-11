import { createFileRoute } from "@tanstack/react-router";
import { ContactsPage } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/contacts")({
  head: () =>
    seo(
      "Контакты и режим работы",
      "Телефоны, адреса офиса и приёма населения, режим работы, карта и реквизиты ООО «МПЖХ».",
    ),
  component: ContactsPage,
});
