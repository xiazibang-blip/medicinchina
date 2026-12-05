import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Почему Китай для лечения",
  description:
    "Честный аргумент в пользу Китая: стоимость, скорость и доступ к передовым методам лечения, таким как CAR-T.",
  alternates: { canonical: `${site.domain}/ru/why-china/` },
};

export default function RussianWhyChina() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Почему пациенты смотрят на Китай
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Китай — не решение для каждого случая, и мы честно скажем, когда это
            не так. Но для растущего числа пациентов он предлагает сочетание,
            которое трудно найти где-либо ещё: передовые методы лечения за часть
            западной цены, с гораздо меньшим ожиданием.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">Стоимость</h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
            Большинство крупных операций на 40–70% дешевле, чем в США, и самый
            большой разрыв — в передовых методах лечения.
          </p>
          <div className="tbl-wrap mt-6">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Процедура</th>
                  <th>Китай</th>
                  <th>США</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CAR-T терапия</td>
                  <td className="num hl-cell">$140–180K</td>
                  <td className="num">$373–475K</td>
                </tr>
                <tr>
                  <td>Аортокоронарное шунтирование</td>
                  <td className="num hl-cell">~$10.5K</td>
                  <td className="num">$70–200K</td>
                </tr>
                <tr>
                  <td>Замена тазобедренного сустава</td>
                  <td className="num hl-cell">$5.5–10K</td>
                  <td className="num">$40–65K</td>
                </tr>
                <tr>
                  <td>ЭКО (IVF)</td>
                  <td className="num hl-cell">$4–7K</td>
                  <td className="num">$15–25K</td>
                </tr>
                <tr>
                  <td>МРТ</td>
                  <td className="num hl-cell">~$70</td>
                  <td className="num">$500–3,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-12 text-3xl">Скорость</h2>
          <ul className="mt-6 grid max-w-2xl gap-3 text-[1rem] text-muted">
            <li className="border-l-2 border-celadon pl-4">
              Приём специалиста за{" "}
              <strong className="text-ink">дни или недели</strong>, а не месяцы.
            </li>
            <li className="border-l-2 border-celadon pl-4">
              Некоторые программы CAR-T начинаются примерно через{" "}
              <strong className="text-ink">8 дней</strong> после подачи документов.
            </li>
            <li className="border-l-2 border-celadon pl-4">
              Комплексные обследования за{" "}
              <strong className="text-ink">один-два дня</strong>.
            </li>
          </ul>

          <h2 className="mt-12 text-3xl">Доступ</h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
            Некоторые методы лечения одобрены или широко применяются в Китае
            раньше — или значительно дешевле.
          </p>
          <ul className="mt-5 grid max-w-2xl gap-2 text-[1rem] text-muted">
            <li>7 одобренных препаратов CAR-T — одни из самых многочисленных в мире</li>
            <li>CAR-T для солидных опухолей (рак желудка) одобрен</li>
            <li>Около 530 новых препаратов и устройств в зоне Боао</li>
            <li>Одни из крупнейших в мире исследований клеточной и генной терапии</li>
          </ul>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            Подходит ли Китай вашему случаю?
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            Расскажите о вашем диагнозе — мы честно скажем, подходит ли вам Китай.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("Здравствуйте, MedicInChina — подходит ли мне Китай?")}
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
