import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Как мы работаем",
  description:
    "Как MedicInChina организует ваше лечение в Китае шаг за шагом — от бесплатного первого разговора до наблюдения после возвращения.",
  alternates: { canonical: `${site.domain}/ru/how-it-works/` },
};

const steps = [
  ["Бесплатный первый разговор", "Расскажите о диагнозе или что вы ищете в WhatsApp или по почте. Мы честно скажем, подходит ли вам Китай."],
  ["Разбор документов и диагноза", "Поможем собрать и перевести документы, затем передадим их специалисту по вашему профилю."],
  ["Подбор больницы и специалиста", "Предложим больницы и врачей и получим письменную смету до любых обязательств."],
  ["Второе мнение", "Если нужно подтверждение до поездки, организуем второе мнение письменно или по видео."],
  ["Виза и поездка", "Подготовим приглашение или документы на визу и поможем спланировать поездку."],
  ["Сопровождение на месте", "Двуязычный сопровождающий, транспорт, проживание и помощь на каждом приёме."],
  ["Наблюдение после возвращения", "Передадим полные документы и останемся на связи до 12 месяцев."],
];

export default function RussianHowItWorks() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Как мы работаем</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Один координатор, одна точка контакта — от первого вопроса до
            наблюдения после возвращения.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <ol className="grid gap-8">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid gap-4 sm:grid-cols-[3.5rem_1fr]">
                <div className="font-display text-3xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="border-t border-line pt-4">
                  <h2 className="text-xl">{t}</h2>
                  <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-muted">
                    {d}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
            <div>
              <h2 className="text-xl">Чего мы не делаем</h2>
              <ul className="mt-3 grid gap-2 text-[0.97rem] text-muted">
                <li>Не ставим диагноз и не лечим.</li>
                <li>Не обещаем результаты.</li>
                <li>Не накручиваем медицинские счета.</li>
                <li>Не навязываем больницу, которая не подходит вашему случаю.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl">Стоимость</h2>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                Прозрачная координационная плата, отдельная от счёта больницы,
                которую вы оплачиваете напрямую, и фиксируемая письменно.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            Начните с бесплатного разговора
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            Расскажите, с чем столкнулись — мы скажем, чем можем помочь.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("Здравствуйте, MedicInChina — хочу начать бесплатный разговор.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Написать в WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
