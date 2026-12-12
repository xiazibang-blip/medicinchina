import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с MedicInChina в WhatsApp, по почте или WeChat для бесплатной первой консультации о лечении в Китае.",
  alternates: { canonical: `${site.domain}/ru/contact/` },
};

const channels = [
  {
    name: "WhatsApp",
    value: site.whatsapp,
    href: waLink("Здравствуйте, MedicInChina — хочу бесплатную консультацию."),
    hint: "Быстрее всего — отвечаем в течение одного рабочего дня.",
  },
  {
    name: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "Для документов и длинных вопросов.",
  },
  {
    name: "WeChat",
    value: site.wechat,
    href: null,
    hint: "Добавьте нас по ID.",
  },
];

export default function RussianContact() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Контакты</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Первый разговор бесплатен и ни к чему не обязывает. Расскажите, с чем
            столкнулись — и мы честно скажем, чем можем помочь.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-4">
            {channels.map((c) => {
              const inner = (
                <div className="rounded-lg border border-line bg-surface p-5">
                  <div className="text-[0.82rem] font-semibold text-faint">{c.name}</div>
                  <div className="mt-1 font-medium text-ink" dir="ltr">{c.value}</div>
                  <div className="mt-1 text-[0.88rem] text-muted">{c.hint}</div>
                </div>
              );
              return c.href ? (
                <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
                  {inner}
                </a>
              ) : (
                <div key={c.name}>{inner}</div>
              );
            })}
            <p className="text-[0.85rem] leading-relaxed text-faint">
              Часы работы: {site.hours}
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-2xl">Отправить запрос</h2>
            <p className="mt-2 text-[0.95rem] text-muted">
              Поделитесь только тем, что вам комфортно. Медицинские документы
              можно прислать позже.
            </p>
            <p className="mt-4 text-[0.9rem] text-muted">
              Быстрее всего: напишите нам напрямую в WhatsApp кнопкой выше — мы
              ответим в течение рабочего дня.
            </p>
            <a
              className="btn btn-primary mt-4"
              href={waLink("Здравствуйте, MedicInChina — хочу бесплатную консультацию.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
