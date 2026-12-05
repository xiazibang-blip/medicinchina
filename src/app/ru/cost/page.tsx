import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Стоимость лечения в Китае",
  description:
    "Сколько на самом деле стоит лечение в Китае: цены на операции в сравнении с США и цены на лекарства. Без накруток на медицинские счета.",
  alternates: { canonical: `${site.domain}/ru/cost/` },
};

const procedures = [
  ["Аортокоронарное шунтирование (CABG)", "$10.5K", "$70–200K"],
  ["Замена тазобедренного сустава", "$5.5–10K", "$40–65K"],
  ["Замена коленного сустава", "$10.4K", "$30–50K"],
  ["Спондилодез (сращение позвонков)", "$6.5K", "$50–100K"],
  ["Цикл ЭКО (IVF)", "$4–7K", "$15–25K"],
  ["Имплантация зуба", "$800–1.8K", "$3–6K"],
  ["Коронарная ангиопластика со стентом", "$5–8K", "$28–35K"],
  ["Удаление желчного пузыря", "до $2K", "~$10K"],
  ["Рукавная резекция желудка", "$8–10K", "$15–25K"],
  ["Комплексное обследование", "$500–1,000", "$3–10K"],
];

export default function RussianCost() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Сколько стоит лечение в Китае
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Две отдельные вещи: счёт больницы, который вы оплачиваете напрямую, и
            наша координационная плата. Мы не накручиваем медицинские счета.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">Цены на операции в сравнении</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Ориентировочные цены — итоговая стоимость зависит от больницы,
            отделения и вашего случая.
          </p>
          <div className="tbl-wrap mt-6">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Операция</th>
                  <th>Китай</th>
                  <th>США</th>
                </tr>
              </thead>
              <tbody>
                {procedures.map(([p, cn, us]) => (
                  <tr key={p}>
                    <td>{p}</td>
                    <td className="num hl-cell">{cn}</td>
                    <td className="num">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-3xl">Цены на лекарства</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Самая большая разница — в передовых препаратах, особенно клеточной
            терапии.
          </p>
          <div className="tbl-wrap mt-6">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Препарат (цена из прайса)</th>
                  <th>Китай</th>
                  <th>США</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CAR-T — аксикабтаген (奕凯达)</td>
                  <td className="num hl-cell">~$166K</td>
                  <td className="num">$373K</td>
                </tr>
                <tr>
                  <td>CAR-T — релмакабтаген (倍诺达)</td>
                  <td className="num hl-cell">~$179K</td>
                  <td className="num">$410K</td>
                </tr>
                <tr>
                  <td>CAR-T — BCMA (миелома)</td>
                  <td className="num hl-cell">~$159K</td>
                  <td className="num">$465K</td>
                </tr>
                <tr>
                  <td>CAR-T для солидных опухолей — satri-cel</td>
                  <td className="num hl-cell">~$146K</td>
                  <td className="num">нет аналога</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-3xl">Наша координационная плата</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Прозрачная координационная плата, фиксируемая письменно до начала —
            отдельно от счёта больницы, который вы оплачиваете напрямую. Мы не
            накручиваем медицинские счета; плата зависит от вашего случая, и мы
            называем её после того, как поймём, что вам нужно.
          </p>

          <div className="note mt-10">
            <strong>Не входит ни в одну смету:</strong> международные
            авиабилеты, визовые сборы при необходимости, осложнения или
            продление пребывания. Каждая смета даётся письменно и по пунктам.
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            Получите письменную оценку для вашего случая
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            Расскажите о вашем диагнозе или что вы ищете — мы получим для вас
            письменную смету.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("Здравствуйте, MedicInChina — нужна оценка стоимости.")}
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
