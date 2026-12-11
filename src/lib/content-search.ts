import { documents, houses, news, type Doc } from "./site-data";
import { normalize, searchChats } from "./max-search";

export function filterDocuments(docs: Doc[], query: string, category = "all", year = "all") {
  return docs.filter(
    (doc) =>
      normalize(doc.title).includes(normalize(query)) &&
      (category === "all" || doc.category === category) &&
      (year === "all" || doc.date.startsWith(year)),
  );
}

export const houseAddresses = houses.flatMap((house) =>
  house.numbers.map((number) => ({
    id: `${house.street}-${number}`,
    address: `${house.street}, д ${number}`,
  })),
);
export function findHouses(query: string) {
  return query.trim() ? searchChats(houseAddresses, query, houseAddresses.length) : houseAddresses;
}

export const searchPages = [
  {
    title: "Передача показаний счётчиков",
    description: "С 23 по 25 число: онлайн, телефоны и ящики приёма",
    to: "/pokazaniya",
  },
  { title: "Домовые чаты MAX", description: "Найти чат по адресу своего дома", to: "/max" },
  {
    title: "Контакты и режим работы",
    description: "Телефоны, адреса, приём населения и реквизиты",
    to: "/contacts",
  },
  {
    title: "О компании",
    description: "Управляющая компания ООО «МПЖХ», руководство",
    to: "/about",
  },
  {
    title: "Информация для должников",
    description: "Рассрочка оплаты задолженности",
    to: "/informatsiya-dlya-dolzhnikov",
  },
  {
    title: "Вопросы и ответы",
    description: "Обращения, приём, аварийная служба",
    to: "/questions-and-answers",
  },
  {
    title: "Информация о домах",
    description: "Список многоквартирных домов",
    to: "/documents/informatsiya-o-domakh",
  },
  {
    title: "Тарифы и нормативы",
    description: "Коммунальные ресурсы: вода, отопление, электроэнергия",
    to: "/documents/tarify-na-kommunalnye-resursy-i-normativy",
  },
  {
    title: "Документы и отчётность",
    description: "Лицензия, договор управления, планы работ",
    to: "/documents",
  },
  { title: "Полезная информация", description: "Законы и положения", to: "/useful-info" },
] as const;

export function searchSite(query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  const matches = (text: string) =>
    words.length > 0 && words.every((word) => normalize(text).includes(word));
  return {
    pages: searchPages.filter((page) => matches(`${page.title} ${page.description}`)),
    docs: documents.filter((doc) => matches(doc.title)),
    posts: news.filter((post) => matches(`${post.title} ${post.excerpt} ${post.body.join(" ")}`)),
  };
}
