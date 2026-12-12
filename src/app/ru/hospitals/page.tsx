import type { Metadata } from "next";
import Link from "next/link";
import { hospitals } from "@/lib/hospitals";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Больницы в Китае",
  description:
    "С какими больницами в Китае работает MedicInChina: ведущие государственные больницы с международными отделениями и аккредитованные частные больницы.",
  alternates: { canonical: `${site.domain}/ru/hospitals/` },
};

const order = [
  ["Comprehensive", "Универсальные"],
  ["Cancer", "Онкология"],
  ["Specialty", "Специализированные"],
  ["International & private", "Международные и частные"],
] as const;

export default function RussianHospitals() {
  const grouped = order.map(([cat, label]) => ({
    cat,
    label,
    items: hospitals.filter((h) => h.category === cat),
  }));

  return (
    <div>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Больницы</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Это примеры уровня больниц, с которыми мы работаем — ведущие
            государственные больницы Китая и аккредитованные частные центры,
            многие с международными отделениями.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-12">
            {grouped.map((g) => (
              <div key={g.cat}>
                <h2 className="text-xl">{g.label}</h2>
                <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
                  {g.items.map((h) => (
                    <li key={h.slug} className="bg-surface">
                      <Link
                        href={`/hospitals/${h.slug}/`}
                        className="block px-5 py-4 transition-colors hover:bg-paper-2"
                      >
                        <div className="font-medium text-ink">
                          {h.name}
                          <span className="ml-2 text-[0.85rem] text-faint">{h.nameZh}</span>
                        </div>
                        <div className="mt-0.5 text-[0.92rem] text-muted">
                          {h.city} — {h.tagline}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="note mt-12">
            <strong>Заметка о нашем подходе.</strong> Мы подбираем больницу под
            ваш конкретный случай — а не из фиксированного списка. Больницы
            принимают все клинические решения; мы координируем ваше лечение и
            логистику.
          </div>
        </div>
      </section>
    </div>
  );
}
