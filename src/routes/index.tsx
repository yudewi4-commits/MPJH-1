import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  FileText,
  Gauge,
  HandCoins,
  MapPin,
  Phone,
  ReceiptText,
  Siren,
} from "lucide-react";
import hero from "@/assets/hero-courtyard.jpg";
import { Button } from "@/components/ui/button";
import { MaxLogo } from "@/components/site/MaxLogo";
import { MaxSearch } from "@/components/site/MaxSearch";
import { NewsCards } from "@/components/site/ContentPages";
import { seo } from "@/components/site/seo";
import { company, news } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Управляющая компания",
      "Официальный сайт ООО «МПЖХ» в Волжском. Домовые чаты MAX, передача показаний, информация о домах, тарифы, документы и контакты.",
    ),
  component: Index,
});
const services = [
  { title: "Передать показания", note: "С 23 по 25 число", icon: Gauge, to: "/pokazaniya" },
  { title: "Домовые чаты MAX", note: "Новости вашего дома", icon: MaxLogo, to: "/max" },
  {
    title: "Найти свой дом",
    note: "Адреса и информация",
    icon: Building2,
    to: "/documents/informatsiya-o-domakh",
  },
  {
    title: "Тарифы и нормативы",
    note: "Стоимость коммунальных услуг",
    icon: ReceiptText,
    to: "/documents/tarify-na-kommunalnye-resursy-i-normativy",
  },
  { title: "Контакты и приём", note: "Телефоны и режим работы", icon: Phone, to: "/contacts" },
  {
    title: "Вопросы и ответы",
    note: "Ответы на частые вопросы",
    icon: CircleHelp,
    to: "/questions-and-answers",
  },
  {
    title: "Информация для должников",
    note: "Оплата и рассрочка",
    icon: HandCoins,
    to: "/informatsiya-dlya-dolzhnikov",
  },
  {
    title: "Документы и отчётность",
    note: "Открытая информация",
    icon: FileText,
    to: "/documents",
  },
] as const;
function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={hero}
          alt="Благоустроенный двор многоквартирных домов"
          data-decorative
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="hero-shade absolute inset-0" />
        <div className="container-site relative py-10 md:py-14">
          <p className="mb-5 flex items-center gap-2 text-sm font-medium text-ink-foreground/85">
            <MapPin className="size-4 shrink-0" />
            Управляющая компания ООО «МПЖХ» · Волжский
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] md:text-[50px]">
            Управляем домами.
            <br />
            Заботимся о жителях.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-foreground/85">
            Обслуживание многоквартирных домов в Волжском. Всё, что нужно жителям, — в одном месте.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="h-auto min-h-12 whitespace-normal px-5 text-base">
              <Link to="/max">
                <MaxLogo className="size-6" />
                Найти свой домовой чат
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto min-h-12 whitespace-normal border-ink-foreground/40 bg-ink/40 px-5 text-base text-ink-foreground hover:bg-ink hover:text-ink-foreground"
            >
              <Link to="/pokazaniya">
                <Gauge />
                Передать показания
              </Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <Link
              to="/documents/informatsiya-o-domakh"
              className="flex items-center gap-1 hover:underline"
            >
              Найти свой дом
              <ChevronRight className="size-4" />
            </Link>
            <Link to="/contacts" className="flex items-center gap-1 hover:underline">
              Связаться с компанией
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <div className="border-b border-notice-border bg-notice text-notice-foreground">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
          <p className="flex items-center gap-2">
            <Siren className="size-5 shrink-0" />
            <b>Аварийная служба · круглосуточно</b>
          </p>
          <a className="font-semibold" href={company.emergency.href}>
            {company.emergency.phone}
          </a>
        </div>
      </div>
      <section className="container-site py-9 md:py-11">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Сервисы для жителей</h2>
          <span className="hidden text-sm text-muted-foreground sm:block">
            Быстро. Просто. По делу.
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, note, icon: Icon, to }) => (
            <Link
              key={to}
              to={to}
              className="group flex min-h-24 items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary hover:bg-primary-soft"
            >
              <Icon className="size-7 shrink-0 text-primary" />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold group-hover:text-primary">
                  {title}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">{note}</span>
              </span>
              <ChevronRight className="ml-auto size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-primary-soft">
        <div className="container-site py-8 md:py-10">
          <div className="mb-5 flex items-start gap-4">
            <MaxLogo className="size-14 shrink-0" />
            <div>
              <h2 className="text-3xl font-semibold">Ваш дом теперь в MAX</h2>
              <p className="mt-2 text-muted-foreground">
                Найдите чат своего дома, чтобы получать актуальную информацию и общаться с соседями.
              </p>
            </div>
          </div>
          <MaxSearch size="md" />
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
            <p className="text-muted-foreground">
              Установите MAX → выберите адрес дома → вступите в чат
            </p>
            <Link to="/max" className="flex items-center gap-2 font-medium text-primary">
              Как подключиться
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="container-site py-10">
        <h2 className="mb-6 text-2xl font-semibold">Важно знать</h2>
        <div className="grid gap-7 md:grid-cols-2">
          <div className="flex gap-4 border-l-2 border-primary pl-5">
            <CalendarDays className="mt-1 size-6 shrink-0 text-primary" />
            <div>
              <h3 className="text-lg font-semibold">Показания — с 23 по 25 число</h3>
              <p className="my-2 text-muted-foreground">
                Передавайте показания счётчиков ежемесячно: онлайн, по телефону или через ящики
                приёма.
              </p>
              <Link to="/pokazaniya" className="text-sm font-medium text-primary">
                Все способы передачи →
              </Link>
            </div>
          </div>
          <div className="flex gap-4 border-l-2 border-primary pl-5">
            <MapPin className="mt-1 size-6 shrink-0 text-primary" />
            <div>
              <h3 className="text-lg font-semibold">Приём населения — на Нариманова, 4</h3>
              <p className="my-2 text-muted-foreground">
                С 1 октября 2025 года. Вход с улицы Нариманова, ЖЭУ 17 микрорайона.
              </p>
              <Link to="/contacts" className="text-sm font-medium text-primary">
                Режим работы и маршрут →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container-site border-t border-border py-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Новости и объявления</h2>
          <Link
            to="/news"
            className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary"
          >
            Все новости
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <NewsCards items={news.slice(0, 3)} />
      </section>
      <section className="mt-6 border-y border-border bg-card">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-3 text-sm font-medium text-primary">О компании</p>
            <h2 className="text-3xl font-semibold">ООО «МПЖХ»</h2>
            <p className="my-4 max-w-lg leading-relaxed text-muted-foreground">
              Управляющая компания в городе Волжском. Информация о деятельности, руководстве и
              обслуживаемых домах открыта для жителей.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 font-medium text-primary">
              Подробнее о компании
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold">Связаться с нами</h2>
            <a href={company.phoneHref} className="text-2xl font-semibold text-primary">
              {company.phone}
            </a>
            <p className="mt-3 text-muted-foreground">
              Офис: {company.officeShort}
              <br />
              Приём населения: {company.receptionAddress}
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-3 inline-block font-medium text-primary"
            >
              {company.email}
            </a>
            <Link
              to="/contacts"
              className="mt-3 flex items-center gap-2 text-sm font-medium text-primary"
            >
              Все контакты и режим работы
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
