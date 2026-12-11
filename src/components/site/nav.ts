import type { LinkProps } from "@tanstack/react-router";
export type To = NonNullable<LinkProps["to"]>;
export type NavLeaf = { label: string; to: To; hint?: string };
export type NavItem = NavLeaf & { children?: NavLeaf[] };

export const mainNav: NavItem[] = [
  { label: "Главная", to: "/" },
  {
    label: "Жителям",
    to: "/pokazaniya",
    children: [
      { label: "Передача показаний", to: "/pokazaniya", hint: "С 23 по 25 число" },
      { label: "Тарифы и нормативы", to: "/documents/tarify-na-kommunalnye-resursy-i-normativy" },
      { label: "Информация для должников", to: "/informatsiya-dlya-dolzhnikov" },
      { label: "Полезная информация", to: "/useful-info", hint: "Законы и положения" },
      { label: "Вопросы и ответы", to: "/questions-and-answers" },
    ],
  },
  { label: "Наши дома", to: "/documents/informatsiya-o-domakh" },
  { label: "Домовые чаты MAX", to: "/max" },
  {
    label: "Документы и отчётность",
    to: "/documents",
    children: [
      { label: "Все документы", to: "/documents" },
      { label: "Общая информация", to: "/documents/general-information" },
      { label: "Информация о домах", to: "/documents/informatsiya-o-domakh" },
      { label: "Тарифы и нормативы", to: "/documents/tarify-na-kommunalnye-resursy-i-normativy" },
    ],
  },
  { label: "Новости", to: "/news" },
  { label: "О компании", to: "/about" },
  { label: "Контакты", to: "/contacts" },
];
