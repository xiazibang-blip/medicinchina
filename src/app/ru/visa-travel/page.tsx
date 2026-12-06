import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Виза и поездка для лечения в Китае",
  description:
    "Как въехать в Китай для лечения: безвизовый въезд, медицинский маршрут Хайнаня, транзит 240 часов и виза S2.",
  alternates: { canonical: `${site.domain}/ru/visa-travel/` },
};

const routes = [
  ["Безвизовый въезд", "30 дней", "Около 50 стран, включая большинство стран Европы, Австралию, Новую Зеландию, Японию, Корею и Канаду."],
  ["Хайнань без визы", "30 дней", "61 страна, включая США — лечение прямо указано как цель (маршрут Боао)."],
  ["Транзит 240 часов", "10 дней", "55+ стран, включая США — нужен билет в третью страну."],
  ["Виза S2", "до 180 дней", "Для длительного или повторного лечения — обычно нужно приглашение от больницы."],
];

export default function RussianVisa() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Виза и поездка</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Единой «медицинской визы» в Китае нет — но есть несколько способов
            въезда. Правильный путь зависит от вашего гражданства, длительности
            лечения и места лечения.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Путь</th>
                  <th>Пребывание</th>
                  <th>Кому подходит</th>
                </tr>
              </thead>
              <tbody>
                {routes.map(([r, stay, who]) => (
                  <tr key={r}>
                    <td className="hl-cell">{r}</td>
                    <td className="num">{stay}</td>
                    <td>{who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose mt-10">
            <h2>Практические замечания</h2>
            <ul>
              <li>
                30 дней может не хватить на операцию с восстановлением. Если
                лечение будет дольше, заранее планируем визу S2.
              </li>
              <li>
                Мы готовим приглашения и визовые документы в рамках координации.
              </li>
              <li>
                Правила меняются — проверяйте свой случай на en.nia.gov.cn или в
                ближайшем китайском посольстве до бронирования.
              </li>
            </ul>

            <h2>Как передвигаться на месте</h2>
            <p>
              Мы организуем встречу в аэропорту, транспорт до больницы и обратно
              и проживание рядом с местом лечения.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            Проверьте правильный путь для вашего случая
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            Расскажите о вашем гражданстве и лечении — мы подтвердим правильный
            путь до любого бронирования.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("Здравствуйте, MedicInChina — какая виза мне нужна?")}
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
