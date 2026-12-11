import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Clock3, ExternalLink, FileCheck2, Mail, MapPin, Navigation, Phone, Siren, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { company, extensions, management, schedule } from "@/lib/site-data";
import { companyLocations, yandexLocationLinks } from "@/lib/company-locations";
import { PageShell } from "./PageShell";

function Hours({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <dl className="divide-y divide-border">{rows.map(([day, time]) => <div key={day} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3 text-sm sm:text-base"><dt className="text-muted-foreground">{day}</dt><dd className="text-right font-medium">{time}</dd></div>)}</dl>;
}

function CompanyDetails() {
  return <dl className="divide-y divide-border break-words">{[
    ["Наименование", company.fullName], ["ИНН / КПП", `${company.inn} / ${company.kpp}`],
    ["Юридический адрес", company.legalAddress], ["Генеральный директор", company.director],
    ["Расчётный счёт и банк", company.account], ["Корреспондентский счёт", company.corrAccount],
  ].map(([label, value]) => <div key={label} className="grid gap-1 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-5"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="min-w-0 text-sm font-medium leading-relaxed">{value}</dd></div>)}</dl>;
}

export function ContactsPage() {
  const [selected, setSelected] = useState<keyof typeof companyLocations>("reception");
  const location = companyLocations[selected];
  const links = yandexLocationLinks(location);
  return <PageShell title="Контакты и режим работы" lead="Приём жителей, телефоны отделов и адреса компании" crumbs={[{ label: "Контакты" }]}>
    <section className="mb-9 grid gap-6 border-b border-border pb-8 md:grid-cols-[1fr_1fr]">
      <div><p className="mb-3 text-sm text-muted-foreground">Единый телефон компании</p><a href={company.phoneHref} className="inline-flex items-center gap-3 whitespace-nowrap font-display text-2xl font-semibold"><Phone className="size-5 text-primary" />{company.phone}</a><a href={`mailto:${company.email}`} className="mt-4 flex w-fit items-center gap-3 text-base font-medium hover:text-primary"><Mail className="size-5 text-muted-foreground" />{company.email}</a></div>
      <div className="border-l-2 border-notice-border pl-5"><h2 className="flex items-center gap-2 text-lg font-semibold"><Siren className="size-5 text-notice-foreground" />Аварийная служба</h2><p className="mt-1 text-sm text-muted-foreground">Круглосуточно, без выходных</p><div className="mt-4 flex flex-wrap gap-x-6 gap-y-3"><a href={company.emergency.href} className="whitespace-nowrap text-lg font-semibold hover:text-primary">{company.emergency.phone}</a><a href={company.emergency.extraHref} className="whitespace-nowrap text-lg font-semibold hover:text-primary">{company.emergency.extra}</a></div></div>
    </section>

    <section aria-label="Адреса и расписание" className="mb-10 grid gap-5 md:grid-cols-2">
      {(["reception", "office"] as const).map((key) => {
        const place = companyLocations[key];
        return <article key={key} className="flex min-w-0 flex-col rounded-3xl bg-card p-5 shadow-soft sm:p-7">
          <div className="mb-5 flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-foreground">{key === "reception" ? <Users className="size-5" /> : <Building2 className="size-5" />}</span><h2 className="text-xl font-semibold">{place.title}</h2></div>
          <div className="min-h-36"><p className="text-lg font-semibold">{place.address}</p><p className="mt-1 text-sm text-muted-foreground">г. Волжский</p>{key === "reception" ? <><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{company.receptionNote}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Кабинет № 1 — расчёты; кабинет № 7 — работа с населением.</p></> : <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Центральный офис и юридический адрес управляющей компании.</p>}</div>
          <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold"><Clock3 className="size-4 text-muted-foreground" />Режим работы</h3>
          <Hours rows={key === "reception" ? schedule.population : schedule.office} />
          <div className="mt-auto pt-6"><Button asChild variant="secondary" className="h-12 w-full rounded-full text-base"><a href={yandexLocationLinks(place).route} target="_blank" rel="noreferrer"><Navigation />Построить маршрут<ExternalLink /></a></Button></div>
        </article>;
      })}
    </section>

    <section className="mb-12" aria-labelledby="map-title">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><h2 id="map-title" className="text-2xl font-semibold">Как нас найти</h2><div className="flex max-w-full gap-1 rounded-full bg-secondary p-1" role="group" aria-label="Адрес на карте">{(["reception", "office"] as const).map((key) => <Button key={key} variant="ghost" aria-pressed={selected === key} onClick={() => setSelected(key)} className={`h-11 rounded-full px-4 text-sm ${selected === key ? "bg-card text-foreground shadow-soft hover:bg-card" : "text-muted-foreground"}`}>{companyLocations[key].title}</Button>)}</div></div>
      <div className="overflow-hidden rounded-3xl border border-border bg-secondary"><iframe title={`Яндекс Карты: ${location.address}`} src={links.embed} className="h-[360px] w-full border-0 md:h-[400px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4"><p className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" />г. Волжский, {location.address}</p><Button asChild variant="outline" className="h-11 rounded-full"><a href={links.map} target="_blank" rel="noreferrer">Открыть в Яндекс Картах<ExternalLink /></a></Button></div>
    </section>

    <section className="grid gap-10 border-t border-border pt-8 lg:grid-cols-2">
      <div className="min-w-0"><h2 className="mb-3 text-2xl font-semibold">Телефоны отделов</h2><p className="mb-4 text-sm text-muted-foreground">Позвоните на {company.phone} и наберите добавочный номер.</p><dl className="divide-y divide-border">{extensions.map(({ who, ext }) => <div key={who} className="grid grid-cols-[minmax(0,1fr)_90px] gap-4 py-4"><dt className="text-sm leading-relaxed">{who}</dt><dd className="text-right text-sm font-semibold">{ext}</dd></div>)}</dl><div className="mt-8 rounded-3xl bg-secondary/70 p-5"><h3 className="mb-1 text-lg font-semibold">Приём управляющих</h3><Hours rows={schedule.manager} /></div></div>
      <div className="min-w-0"><h2 className="mb-3 text-2xl font-semibold">Реквизиты компании</h2><CompanyDetails /></div>
    </section>
  </PageShell>;
}

export function AboutPage() {
  return <PageShell title="О компании" lead="ООО «МПЖХ» · Управление многоквартирными домами в Волжском" crumbs={[{ label: "О компании" }]}>
    <section className="mb-10 grid gap-8 border-b border-border pb-9 lg:grid-cols-[1.2fr_1fr]">
      <div><p className="mb-4 text-2xl font-semibold leading-snug">Работаем в Волжском с {company.founded} года</p><p className="max-w-2xl leading-relaxed text-muted-foreground">Компания осуществляет управление многоквартирными домами. Работы по текущему ремонту и содержанию общего имущества согласовываются с собственниками; учёт поступлений и расходов ведётся по каждому дому.</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="secondary" className="h-12 rounded-full px-5"><Link to="/documents/informatsiya-o-domakh"><Building2 />Наши дома<ArrowRight /></Link></Button><Button asChild variant="outline" className="h-12 rounded-full px-5"><Link to="/documents" search={{ category: "general" }}><FileCheck2 />Лицензия и документы</Link></Button></div></div>
      <div className="border-l-2 border-border pl-6"><h2 className="mb-4 text-lg font-semibold">Обратиться в компанию</h2><p className="mb-5 leading-relaxed text-muted-foreground">Официальные обращения — через ГИС ЖКХ. Вопросы по начислениям и обслуживанию дома — в отдел по работе с населением.</p><div className="flex flex-wrap gap-3"><Button asChild variant="secondary" className="h-12 rounded-full"><Link to="/contacts"><Users />Личный приём<ArrowRight /></Link></Button><Button asChild variant="outline" className="h-12 rounded-full"><a href="https://dom.gosuslugi.ru/" target="_blank" rel="noreferrer">ГИС ЖКХ<ExternalLink /></a></Button></div></div>
    </section>
    <section className="mb-12" aria-labelledby="management-title"><h2 id="management-title" className="mb-5 text-2xl font-semibold">Руководство и специалисты</h2><dl className="grid gap-x-10 md:grid-cols-2">{management.map(([role, name]) => <div key={role} className="flex min-h-28 flex-col justify-center border-b border-border py-5"><dt className="mb-2 text-sm text-muted-foreground">{role}</dt><dd className="text-base font-semibold">{name}</dd></div>)}</dl></section>
    <section className="grid gap-10 border-t border-border pt-8 lg:grid-cols-2"><div><h2 className="mb-4 text-2xl font-semibold">Открытая информация</h2><p className="mb-6 leading-relaxed text-muted-foreground">Лицензия, договор управления, перечень домов и планы подготовки к отопительному периоду доступны в разделе документов.</p><Button asChild variant="secondary" className="h-12 rounded-full px-5"><Link to="/documents">Документы и отчётность<ArrowRight /></Link></Button><div className="mt-8"><p className="mb-3 text-sm text-muted-foreground">Связаться с компанией</p><a href={company.phoneHref} className="whitespace-nowrap text-xl font-semibold hover:text-primary">{company.phone}</a><a href={`mailto:${company.email}`} className="mt-3 block w-fit font-medium hover:text-primary">{company.email}</a></div></div><div className="min-w-0"><h2 className="mb-3 text-2xl font-semibold">Сведения об организации</h2><CompanyDetails /></div></section>
  </PageShell>;
}