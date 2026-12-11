import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Лечение + туризм в Китае",
  description:
    "Совместите обследование или лечение с поездкой по Китаю. Трансфер из аэропорта, проживание и программа — вместе с вашим лечением.",
  alternates: { canonical: `${site.domain}/ru/medical-tourism/` },
};

const cities = [
  ["Шанхай", "Ведущие больницы, лёгкий перелёт и рестораны мирового уровня."],
  ["Пекин", "Самые известные больницы Китая и богатая культурная программа."],
  ["Чэнду", "Больница Западного Китая, сычуаньская кухня и панды."],
  ["Ханчжоу", "Отличное лечение у озера Сиху и спокойный ритм."],
  ["Санья / Хайнань", "Лечение в Боао с восстановлением на пляже."],
];

export default function RussianMedicalTourism() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Лечение + туризм
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Обследование или курс лечения не обязаны быть скучным пребыванием в
            больнице. Мы совмещаем ваше лечение с проживанием, трансфером и
            программой — чтобы медицинская поездка стала настоящим путешествием.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">Как выглядит совмещённая поездка</h2>
          <ul className="mt-6 grid gap-3 text-[1rem] text-muted">
            <li className="border-l-2 border-celadon pl-4">Встреча в аэропорту и отель рядом с больницей</li>
            <li className="border-l-2 border-celadon pl-4">Приёмы подстраиваются под вашу программу, а не наоборот</li>
            <li className="border-l-2 border-celadon pl-4">Двуязычный сопровождающий при необходимости</li>
            <li className="border-l-2 border-celadon pl-4">Отдых и восстановление в более тихом месте, если позволяет лечение</li>
          </ul>

          <h2 className="mt-12 text-3xl">Куда едут люди</h2>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {cities.map(([city, note]) => (
              <div key={city} className="bg-surface p-6">
                <h3 className="text-lg">{city}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{note}</p>
              </div>
            ))}
          </div>

          <div className="note mt-10">
            <strong>Заметка о приоритетах.</strong> Лечение — прежде всего. Туризм
            мы планируем только в рамках того, что допускает ваше лечение, и
            никогда не рискуем восстановлением.
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            Спланируйте совмещённую поездку
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            Расскажите, что вам нужно — мы организуем и лечение, и путешествие.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("Здравствуйте, MedicInChina — хочу лечение + туризм.")}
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
