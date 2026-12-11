import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  Siren,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  company,
  currentTariffs,
  docCategories,
  documents,
  extensions,
  faq,
  formatDate,
  management,
  news,
  readings,
  schedule,
  type DocCategory,
  type NewsItem,
} from "@/lib/site-data";
import { filterDocuments, findHouses } from "@/lib/content-search";
import { DocList } from "./DocList";
import { PageShell, Section } from "./PageShell";
import { MaxLogo } from "./MaxLogo";
import { MaxSearch, MaxSteps } from "./MaxSearch";

const inputClass =
  "h-12 w-full rounded-lg border border-input bg-card px-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30";
export function Emergency() {
  return (
    <div className="rounded-lg border border-notice-border bg-notice p-5 text-notice-foreground">
      <Siren className="mb-2 size-6" />
      <h2 className="text-lg font-semibold">Аварийная служба</h2>
      <p className="mb-3 text-sm">Круглосуточно, без выходных</p>
      <a className="block text-xl font-bold" href={company.emergency.href}>
        {company.emergency.phone}
      </a>
      <a className="mt-2 block font-medium" href={company.emergency.extraHref}>
        {company.emergency.extra}
      </a>
    </div>
  );
}
export function Schedule({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="divide-y divide-border">
      {rows.map(([day, time]) => (
        <div key={day} className="flex flex-wrap justify-between gap-2 py-3">
          <dt className="text-muted-foreground">{day}</dt>
          <dd className="font-medium">{time}</dd>
        </div>
      ))}
    </dl>
  );
}
export function NewsCards({ items }: { items: NewsItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <article key={item.id} className="group flex flex-col border-t-2 border-border pt-5">
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              data-decorative
              className="mb-4 aspect-[16/9] w-full rounded-lg border border-border object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <time dateTime={item.date} className="mb-3 text-sm text-muted-foreground">
            {formatDate(item.date)}
          </time>
          <h3 className="mb-3 text-xl font-semibold leading-snug">
            <Link to="/news/$id" params={{ id: `${item.id}.html` }} className="hover:text-primary">
              {item.title}
            </Link>
          </h3>
          <p className="mb-5 text-[15px] leading-relaxed text-muted-foreground">{item.excerpt}</p>
          <Link
            to="/news/$id"
            params={{ id: `${item.id}.html` }}
            className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Читать новость <ArrowRight className="size-4" />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function DocumentCenter({ allowed }: { allowed?: DocCategory[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [year, setYear] = useState("all");
  const source = allowed ? documents.filter((doc) => allowed.includes(doc.category)) : documents;
  const filtered = filterDocuments(source, query, category, year);
  const years = [...new Set(source.map((doc) => doc.date.slice(0, 4)))].sort().reverse();
  return (
    <>
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_220px_150px]">
        <div className="relative">
          <label htmlFor="doc-query" className="sr-only">
            Поиск документов
          </label>
          <Search className="absolute left-3 top-4 size-4 text-muted-foreground" />
          <input
            id="doc-query"
            placeholder="Название документа"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`${inputClass} pl-10`}
          />
        </div>
        <div>
          <label htmlFor="doc-category" className="sr-only">
            Категория документов
          </label>
          <select
            id="doc-category"
            className={inputClass}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">Все категории</option>
            {Object.entries(docCategories)
              .filter(([key]) => !allowed || allowed.some((value) => value === key))
              .map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label htmlFor="doc-year" className="sr-only">
            Год документа
          </label>
          <select
            id="doc-year"
            className={inputClass}
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="all">Все годы</option>
            {years.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
        Документов: {filtered.length}
      </p>
      <DocList docs={filtered} showCategory />
    </>
  );
}
export function DocumentsPage() {
  return (
    <PageShell
      title="Документы и отчётность"
      lead="Раскрытие информации о деятельности управляющей компании"
      crumbs={[{ label: "Документы и отчётность" }]}
    >
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3 text-primary">
        <Link
          to="/documents/general-information"
          className="font-medium underline underline-offset-4"
        >
          Общая информация
        </Link>
        <Link
          to="/documents/informatsiya-o-domakh"
          className="font-medium underline underline-offset-4"
        >
          Информация о домах
        </Link>
        <Link
          to="/documents/tarify-na-kommunalnye-resursy-i-normativy"
          className="font-medium underline underline-offset-4"
        >
          Тарифы и нормативы
        </Link>
      </div>
      <DocumentCenter />
    </PageShell>
  );
}
export function GeneralPage() {
  return (
    <PageShell
      title="Общая информация"
      lead="Лицензия, договор управления и планы подготовки к отопительному периоду"
      crumbs={[{ label: "Документы", to: "/documents" }, { label: "Общая информация" }]}
    >
      <DocumentCenter allowed={["general"]} />
    </PageShell>
  );
}
export function TariffsPage() {
  return (
    <PageShell
      title="Тарифы и нормативы"
      crumbs={[{ label: "Документы", to: "/documents" }, { label: "Тарифы и нормативы" }]}
    >
      <Section title={`Тарифы с ${currentTariffs.since}`}>
        <dl className="divide-y divide-border border-y border-border">
          {currentTariffs.rows.map(([name, value], i) => (
            <div key={i} className="grid gap-2 py-4 sm:grid-cols-[1fr_200px]">
              <dt>{name}</dt>
              <dd className="font-semibold sm:text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          to="/news/$id"
          params={{ id: `${currentTariffs.newsId}.html` }}
          className="mt-4 inline-flex items-center gap-2 font-medium text-primary"
        >
          Объявление об изменении тарифов <ArrowRight className="size-4" />
        </Link>
      </Section>
      <Section title="Документы и архив тарифов">
        <DocumentCenter allowed={["tariffs", "norms"]} />
      </Section>
    </PageShell>
  );
}
export function HousesPage() {
  const [query, setQuery] = useState("");
  const result = findHouses(query);
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <PageShell
      title="Наши дома"
      lead="Многоквартирные дома под управлением ООО «МПЖХ»"
      crumbs={[{ label: "Документы", to: "/documents" }, { label: "Информация о домах" }]}
    >
      <div className="mb-6 relative max-w-2xl">
        <label htmlFor="house-query" className="sr-only">
          Поиск дома по адресу
        </label>
        <Search className="absolute left-4 top-4 size-5 text-muted-foreground" />
        <input
          id="house-query"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
          }}
          className={`${inputClass} pl-12`}
          placeholder="Улица и номер дома, например: Мира 12"
        />
      </div>
      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
        Найдено адресов: {result.length}
      </p>
      {selected && (
        <div className="mb-6 border-l-4 border-primary bg-primary-soft p-5">
          <h2 className="text-xl font-semibold">{selected}</h2>
          <p className="my-2">Управляющая компания: ООО «МПЖХ»</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/max" className="font-medium text-primary underline">
              Найти домовой чат MAX
            </Link>
            <Link to="/contacts" className="font-medium text-primary underline">
              Связаться с управляющим
            </Link>
            <Link to="/documents" className="font-medium text-primary underline">
              Документы и отчётность
            </Link>
          </div>
        </div>
      )}
      <div className="mb-10 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
        {result.map((house) => (
          <Button
            key={house.id}
            variant="ghost"
            onClick={() => setSelected(house.address)}
            className="h-auto min-h-12 justify-start whitespace-normal rounded-none border-b border-border px-1 text-left text-base"
          >
            <Building2 className="shrink-0 text-primary" />
            {house.address}
            <ArrowRight className="ml-auto shrink-0 text-muted-foreground" />
          </Button>
        ))}
      </div>
      {result.length === 0 && (
        <p className="mb-8 text-muted-foreground">
          Дом не найден. Проверьте адрес или уточните информацию по телефону{" "}
          <a href={company.phoneHref} className="text-primary underline">
            {company.phone}
          </a>
          .
        </p>
      )}
      <Section title="Перечень домов в лицензии">
        <DocList docs={documents.filter((doc) => doc.category === "houses")} />
      </Section>
    </PageShell>
  );
}
export function MaxPage() {
  return (
    <PageShell
      title="Домовые чаты MAX"
      lead="Найдите чат своего дома, чтобы получать актуальную информацию и общаться с соседями"
      crumbs={[{ label: "Домовые чаты MAX" }]}
    >
      <div className="mb-6 flex items-center gap-3">
        <MaxLogo className="size-12" />
        <h2 className="text-2xl font-semibold">Ваш дом теперь в MAX</h2>
      </div>
      <MaxSearch />
      <div className="mt-12">
        <Section title="Как подключиться к домовому чату">
          <MaxSteps />
        </Section>
        <a
          href="https://xn--f1aljz.xn--p1ai/max/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-medium text-primary"
        >
          Поиск на действующем сайте <ExternalLink className="size-4" />
        </a>
      </div>
    </PageShell>
  );
}
export function ReadingsPage() {
  return (
    <PageShell
      title="Передача показаний счётчиков"
      lead="Выберите удобный способ передачи показаний"
      crumbs={[{ label: "Передача показаний" }]}
      aside={<Emergency />}
    >
      <div className="mb-8 flex items-center gap-4 rounded-lg border border-notice-border bg-notice p-5 text-notice-foreground">
        <CalendarDays className="size-8 shrink-0" />
        <p>
          Передавайте показания <strong>с 23 по 25 число каждого месяца</strong>.
        </p>
      </div>
      <Section title="Онлайн">
        <div className="grid gap-3 sm:grid-cols-2">
          {readings.online.map((service) => (
            <a
              key={service.href}
              href={service.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-border bg-card p-5 hover:border-primary"
            >
              <div className="flex-1">
                <h3 className="font-semibold group-hover:text-primary">{service.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{service.note}</p>
              </div>
              <ExternalLink className="size-5 text-primary" />
            </a>
          ))}
        </div>
      </Section>
      <Section title="По телефону">
        {readings.phones.map((service) => (
          <div key={service.href} className="border-b border-border py-4">
            <p className="mb-1 font-medium">{service.title}</p>
            <a
              href={service.href}
              className="inline-flex items-center gap-2 text-xl font-semibold text-primary"
            >
              <Phone className="size-5" />
              {service.phone}
            </a>
            {"note" in service && (
              <p className="mt-2 text-sm text-muted-foreground">{service.note}</p>
            )}
          </div>
        ))}
      </Section>
      <Section title="Ящики приёма показаний">
        <ul className="grid gap-3 sm:grid-cols-2">
          {readings.boxes.map((address) => (
            <li key={address} className="flex items-center gap-2 border-b border-border py-3">
              <MapPin className="size-5 shrink-0 text-primary" />
              {address}
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
export function AboutPage() {
  return (
    <PageShell
      title="О компании"
      lead="Управляющая компания ООО «МПЖХ», г. Волжский"
      crumbs={[{ label: "О компании" }]}
      aside={<Emergency />}
    >
      <Section title="ООО «МПЖХ»">
        <p className="mb-4 text-lg leading-relaxed">
          Компания осуществляет управление многоквартирными домами в городе Волжском с 2015 года.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Информация об обслуживаемых домах, лицензии, договоре управления и подготовке к
          отопительному периоду размещена в разделе документов. Для вопросов по начислениям и
          обслуживанию дома жители могут обратиться в отдел по работе с населением.
        </p>
        <div className="mt-5 flex flex-wrap gap-6">
          <Link
            to="/documents/informatsiya-o-domakh"
            className="font-medium text-primary underline"
          >
            Список наших домов
          </Link>
          <Link to="/documents/general-information" className="font-medium text-primary underline">
            Лицензия и документы
          </Link>
        </div>
      </Section>
      <Section title="Руководство">
        <dl className="divide-y divide-border">
          {management.map(([role, name]) => (
            <div key={role} className="py-4">
              <dt className="mb-1 text-sm text-muted-foreground">{role}</dt>
              <dd className="font-medium">{name}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Обратиться в компанию">
        <p>
          Официальное обращение можно направить через{" "}
          <a
            href="https://dom.gosuslugi.ru/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline"
          >
            ГИС ЖКХ
          </a>{" "}
          или прийти на личный приём.
        </p>
        <Link
          to="/contacts"
          className="mt-4 inline-flex items-center gap-2 font-medium text-primary"
        >
          Контакты и режим работы <ArrowRight className="size-4" />
        </Link>
      </Section>
    </PageShell>
  );
}
export function ContactsPage() {
  const [map, setMap] = useState<"office" | "reception">("reception");
  return (
    <PageShell title="Контакты и режим работы" crumbs={[{ label: "Контакты" }]}>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-8 flex flex-wrap gap-x-8 gap-y-3">
            <a
              href={company.phoneHref}
              className="flex items-center gap-2 text-2xl font-semibold text-primary"
            >
              <Phone className="size-5" />
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 text-lg font-medium text-primary"
            >
              <Mail className="size-5" />
              {company.email}
            </a>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <section>
              <h2 className="mb-3 text-xl font-semibold">Офис и юридический адрес</h2>
              <p className="mb-4">{company.legalAddress}</p>
              <Schedule rows={schedule.office} />
              <a
                href={company.officeRoute}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-medium text-primary"
              >
                Построить маршрут <ExternalLink className="size-4" />
              </a>
            </section>
            <section>
              <h2 className="mb-3 text-xl font-semibold">Приём населения</h2>
              <p className="font-semibold">г. Волжский, {company.receptionAddress}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {company.receptionNote}. С 01.10.2025.
              </p>
              <p className="my-3 text-sm text-muted-foreground">
                Кабинет № 1 — специалисты по расчётам; кабинет № 7 — ведущий специалист по работе с
                населением.
              </p>
              <Schedule rows={schedule.population} />
              <a
                href={company.receptionRoute}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-medium text-primary"
              >
                Построить маршрут <ExternalLink className="size-4" />
              </a>
            </section>
          </div>
        </div>
        <aside>
          <Emergency />
        </aside>
      </div>
      <section className="my-10">
        <div className="mb-4 flex flex-wrap gap-2">
          <Button
            variant={map === "reception" ? "default" : "outline"}
            onClick={() => setMap("reception")}
            className="h-11"
          >
            Приём населения
          </Button>
          <Button
            variant={map === "office" ? "default" : "outline"}
            onClick={() => setMap("office")}
            className="h-11"
          >
            Офис компании
          </Button>
        </div>
        <iframe
          title={
            map === "office" ? "Карта: офис на Оломоуцкой, 21" : "Карта: приём на Нариманова, 4"
          }
          src={`https://maps.google.com/maps?q=${encodeURIComponent(`Волжский, ${map === "office" ? company.officeShort : company.receptionAddress}`)}&output=embed`}
          className="h-80 w-full rounded-lg border border-border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={map === "office" ? company.officeMap : company.receptionMap}
          className="mt-3 inline-flex items-center gap-2 font-medium text-primary"
          target="_blank"
          rel="noreferrer"
        >
          Открыть в Яндекс Картах <ExternalLink className="size-4" />
        </a>
      </section>
      <div className="grid gap-10 lg:grid-cols-2">
        <Section title="Добавочные номера">
          <p className="mb-3 text-muted-foreground">
            Единый телефон:{" "}
            <a href={company.phoneHref} className="font-medium text-primary">
              {company.phone}
            </a>
          </p>
          <dl className="divide-y divide-border">
            {extensions.map((item) => (
              <div key={item.who} className="flex justify-between gap-4 py-3">
                <dt>{item.who}</dt>
                <dd className="shrink-0 font-semibold">{item.ext}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-6 font-semibold">Приём управляющих</h3>
          <Schedule rows={schedule.manager} />
        </Section>
        <Section title="Реквизиты">
          <dl className="divide-y divide-border break-words">
            {[
              ["Полное наименование", company.fullName],
              ["ИНН", company.inn],
              ["КПП", company.kpp],
              ["Генеральный директор", company.director],
              ["Расчётный счёт", company.account],
              ["Корреспондентский счёт", company.corrAccount],
            ].map(([label, value]) => (
              <div key={label} className="py-3">
                <dt className="mb-1 text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    </PageShell>
  );
}
export function UsefulPage() {
  return (
    <PageShell
      title="Полезная информация"
      lead="Законодательство и положения в сфере жилищно-коммунального хозяйства"
      crumbs={[{ label: "Полезная информация" }]}
    >
      <DocumentCenter allowed={["useful"]} />
    </PageShell>
  );
}
export function DebtorsPage() {
  return (
    <PageShell title="Информация для должников" crumbs={[{ label: "Информация для должников" }]}>
      <Section title="Как оформить рассрочку онлайн">
        <DocList docs={documents.filter((doc) => doc.category === "debtors")} />
      </Section>
      <div className="grid gap-10 md:grid-cols-2">
        <Section title="Отдел по работе с задолженностью">
          <a href="tel:+78442435039" className="text-xl font-semibold text-primary">
            8 (8442) 43-50-39
          </a>
          <Schedule
            rows={[
              ["Понедельник – пятница", "08:00 – 20:00"],
              ["Суббота – воскресенье", "09:00 – 20:00"],
            ]}
          />
          <dl className="space-y-4 pt-4">
            {[
              ["dolg@dolggkh.ru", "Обращения по задолженности за ЖКУ"],
              ["oplata@dolggkh.ru", "Квитанции, чеки и платёжные документы"],
              ["rassrochka@dolggkh.ru", "Вопросы рассрочки платежей"],
            ].map(([email, description]) => (
              <div key={email}>
                <dt className="text-sm text-muted-foreground">{description}</dt>
                <dd>
                  <a href={`mailto:${email}`} className="font-medium text-primary">
                    {email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="Очный приём по задолженности">
          <p className="mb-4">г. Волжский, ул. Оломоуцкая, 21</p>
          <Schedule rows={schedule.office} />
        </Section>
      </div>
      <Section title="Информация при банкротстве">
        <p className="mb-4">
          Если вы признаны несостоятельным (банкротом) или намереваетесь обратиться с таким
          заявлением, предоставьте в управляющую компанию:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Копию заявления о признании банкротом.</li>
          <li>Копию паспорта: страницы 2–3 и сведения о всех местах регистрации.</li>
          <li>Копию выписки из домовой книги.</li>
          <li>Копии документов, подтверждающих право собственности.</li>
        </ul>
        <p className="mt-5 border-l-4 border-notice-border bg-notice p-4 text-notice-foreground">
          Жилищно-коммунальные услуги являются текущими платежами и подлежат обязательной оплате
          после подачи заявления в суд.
        </p>
      </Section>
    </PageShell>
  );
}
export function FaqPage() {
  return (
    <PageShell
      title="Вопросы и ответы"
      crumbs={[{ label: "Вопросы и ответы" }]}
      aside={<Emergency />}
    >
      <Accordion type="single" collapsible>
        {faq.map((item, i) => (
          <AccordionItem key={item.q} value={String(i)}>
            <AccordionTrigger className="gap-4 py-5 text-lg font-semibold">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              <p>{item.a}</p>
              {"link" in item &&
                (item.link.to === "/news/$id" ? (
                  <Link
                    to="/news/$id"
                    params={{ id: item.link.id }}
                    className="mt-3 inline-flex font-medium text-primary"
                  >
                    {item.link.label} →
                  </Link>
                ) : (
                  <Link to={item.link.to} className="mt-3 inline-flex font-medium text-primary">
                    {item.link.label} →
                  </Link>
                ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </PageShell>
  );
}
export function NewsPage() {
  const [year, setYear] = useState("all");
  return (
    <PageShell
      title="Новости"
      lead="Объявления и информация для жителей"
      crumbs={[{ label: "Новости" }]}
    >
      <div className="mb-8 max-w-48">
        <label htmlFor="news-year" className="sr-only">
          Год публикации
        </label>
        <select
          id="news-year"
          className={inputClass}
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="all">Все годы</option>
          {[...new Set(news.map((item) => item.date.slice(0, 4)))].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </div>
      <NewsCards items={news.filter((item) => year === "all" || item.date.startsWith(year))} />
    </PageShell>
  );
}
export function NewsDetail({ item }: { item: NewsItem }) {
  return (
    <PageShell
      title={item.title}
      crumbs={[{ label: "Новости", to: "/news" }, { label: "Публикация" }]}
    >
      <article className="max-w-3xl">
        <time dateTime={item.date} className="mb-6 block text-muted-foreground">
          {formatDate(item.date)}
        </time>
        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            data-decorative
            className="mb-6 max-h-[420px] w-full rounded-xl border border-border object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
        <div className="space-y-5 text-lg leading-relaxed">
          {item.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <Link to="/news" className="mt-10 inline-flex items-center gap-2 font-medium text-primary">
          ← Все новости
        </Link>
      </article>
    </PageShell>
  );
}
