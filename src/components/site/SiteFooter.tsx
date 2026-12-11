import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Siren } from "lucide-react";
import { company } from "@/lib/site-data";
import { Logo } from "./Logo";

const col = "space-y-2.5 text-[15px]";
const lnk = "text-ink-foreground/80 hover:text-ink-foreground hover:underline underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink pb-24 text-ink-foreground md:pb-0">
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo inverted />
          <ul className="space-y-2 text-[15px]">
            <li>
              <a className="flex items-center gap-2 font-semibold" href={company.phoneHref}>
                <Phone className="size-4" aria-hidden />
                {company.phone}
              </a>
            </li>
            <li>
              <a className={`flex items-center gap-2 ${lnk}`} href={`mailto:${company.email}`}>
                <Mail className="size-4" aria-hidden />
                {company.email}
              </a>
            </li>
            <li className="flex gap-2 text-ink-foreground/80">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              Офис: {company.legalAddress}
            </li>
            <li className="flex gap-2 text-ink-foreground/80">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              Приём населения: {company.receptionAddress}
            </li>
            <li className="flex gap-2">
              <Siren className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                Аварийная служба, круглосуточно:{" "}
                <a className="font-semibold" href={company.emergency.href}>
                  {company.emergency.phone}
                </a>
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-foreground/60">
            Жителям
          </h2>
          <ul className={col}>
            <li>
              <Link className={lnk} to="/max">
                Домовые чаты MAX
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/pokazaniya">
                Передача показаний
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/documents/informatsiya-o-domakh">
                Наши дома
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/informatsiya-dlya-dolzhnikov">
                Информация для должников
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/questions-and-answers">
                Вопросы и ответы
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-foreground/60">
            Раскрытие информации
          </h2>
          <ul className={col}>
            <li>
              <Link className={lnk} to="/documents">
                Документы и отчётность
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/documents/general-information">
                Общая информация
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/documents/tarify-na-kommunalnye-resursy-i-normativy">
                Тарифы и нормативы
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/useful-info">
                Полезная информация
              </Link>
            </li>
            <li>
              <a className={lnk} href="https://dom.gosuslugi.ru/" target="_blank" rel="noreferrer">
                ГИС ЖКХ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-foreground/60">
            Компания
          </h2>
          <ul className={col}>
            <li>
              <Link className={lnk} to="/about">
                О компании
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/news">
                Новости
              </Link>
            </li>
            <li>
              <Link className={lnk} to="/contacts">
                Контакты и реквизиты
              </Link>
            </li>
            <li>
              <a className={lnk} href={company.vk} target="_blank" rel="noreferrer">
                ВКонтакте
              </a>
            </li>
            <li>
              <a className={lnk} href={company.maxChannel} target="_blank" rel="noreferrer">
                Канал компании в MAX
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <div className="container-site flex flex-col gap-2 py-5 text-sm text-ink-foreground/70 md:flex-row md:items-center md:justify-between">
          <p>
            © 2015–{new Date().getFullYear()} {company.name}. ИНН {company.inn}, КПП {company.kpp}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <a className={lnk} href={company.privacy} target="_blank" rel="noreferrer">
              Политика конфиденциальности
            </a>
            <a className={lnk} href={company.consent} target="_blank" rel="noreferrer">
              Согласие на обработку персональных данных
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
