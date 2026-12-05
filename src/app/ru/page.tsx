import type { Metadata } from "next";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "MedicInChina — передовая медицина в Китае",
  description:
    "MedicInChina помогает иностранным пациентам организовать передовое лечение в Китае — CAR-T, онкология, обследования — с прозрачными ценами и поддержкой на русском языке.",
  alternates: {
    canonical: `${site.domain}/ru/`,
    languages: {
      "en": `${site.domain}/`,
      "ar": `${site.domain}/ar/`,
      "ru": `${site.domain}/ru/`,
    },
  },
};

export default function RussianHome() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-p grid gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-[2.4rem] leading-[1.1] sm:text-5xl">
              Передовая медицина в Китае — организована от начала до конца.
            </h1>
            <p className="mt-6 max-w-xl text-[1.13rem] leading-relaxed text-muted">
              MedicInChina организует подбор больницы, письменную смету, визы,
              перевод и сопровождение на месте для иностранных пациентов — чтобы
              вы сосредоточились на выздоровлении, а не на логистике.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="btn btn-primary"
                href={waLink("Здравствуйте, MedicInChina — хочу бесплатную консультацию.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Начать консультацию
              </a>
              <Link className="btn btn-ghost" href="/cost">
                Смотреть цены
              </Link>
            </div>
          </div>

          {/* Cost anchor */}
          <div className="self-center">
            <div className="border border-line bg-surface p-6 sm:p-7">
              <p className="text-[0.82rem] font-semibold text-faint">
                Ориентировочные цены
              </p>
              <dl className="mt-4 grid gap-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-ink">CAR-T терапия в Китае</dt>
                  <dd className="num font-display text-2xl text-celadon-deep">
                    $100–150K
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Та же терапия в США</dt>
                  <dd className="num font-display text-2xl text-muted">
                    $300–850K
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Why China */}
      <section className="section">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">Почему пациенты выбирают Китай</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {[
              {
                k: "Стоимость",
                d: "Крупные операции на 40–70% дешевле, чем в США, а CAR-T — в разы дешевле западных цен.",
              },
              {
                k: "Скорость",
                d: "Приём за дни или недели, а не месяцы. Некоторые терапии начинаются уже через несколько дней.",
              },
              {
                k: "Доступ",
                d: "Терапии, одобренные или широко применяемые в Китае — CAR-T и новые онкопрепараты — раньше или значительно дешевле.",
              },
            ].map((c) => (
              <div key={c.k} className="bg-surface p-7">
                <h3 className="text-xl">{c.k}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-surface border-y border-line">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">Что мы берём на себя — шаг за шагом</h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Бесплатный первый разговор",
              "Разбор ваших документов и диагноза",
              "Подбор больницы и специалиста",
              "Второе мнение",
              "Виза и поездка",
              "Сопровождение на месте",
              "Наблюдение после возвращения",
            ].map((t, i) => (
              <li key={t} className="border-t-2 border-celadon pt-4">
                <div className="font-display text-2xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 text-lg">{t}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Treatments */}
      <section className="section">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">Что мы организуем</h2>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {[
              "CAR-T терапия рака",
              "Лечение онкологии",
              "Кардиохирургия",
              "Ортопедия и суставы",
              "ЭКО (IVF)",
              "Комплексные обследования",
              "Традиционная китайская медицина",
              "Новые препараты и устройства (Боао)",
            ].map((t) => (
              <div key={t} className="bg-surface p-5">
                <p className="font-medium text-ink">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">Частые вопросы</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                q: "Нужна ли виза?",
                a: "Многие страны могут въезжать в Китай без визы на короткий срок, а для длительного лечения есть виза. Мы проверим ваш случай.",
              },
              {
                q: "Как я плачу?",
                a: "Вы платите больнице напрямую — мы не накручиваем медицинские счета. Наша координационная плата отдельна и прозрачна.",
              },
              {
                q: "Мои данные в безопасности?",
                a: "Мы относимся к вашим документам как к конфиденциальным медицинским данным и делимся ими только с больницами, с которыми вас сводим.",
              },
            ].map((f) => (
              <div key={f.q} className="border-t-2 border-celadon pt-4">
                <h3 className="text-lg">{f.q}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <h2 className="text-3xl text-paper sm:text-4xl">
                Получите бесплатную первую консультацию
              </h2>
              <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
                Расскажите о вашем диагнозе или что вы ищете — мы честно скажем,
                подходит ли вам Китай и сколько это будет стоить, без обязательств.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                className="btn btn-paper"
                href={waLink("Здравствуйте, MedicInChina — хочу бесплатную консультацию.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
