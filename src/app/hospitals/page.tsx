import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";
import { hospitals } from "@/lib/hospitals";

export const metadata: Metadata = {
  title: "Hospitals in China",
  description:
    "The kinds of hospitals MedicInChina works with in China: top-ranked public hospitals with international departments, and accredited private hospitals.",
};

const order = [
  "Comprehensive",
  "Cancer",
  "Specialty",
  "International & private",
];

export default function Hospitals() {
  const grouped = order.map((cat) => ({
    cat,
    items: hospitals.filter((h) => h.category === cat),
  }));

  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Hospitals</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            These are examples of the standard of hospital we coordinate with —
            China&apos;s highest-ranked public hospitals and accredited private
            centers, many with dedicated international departments.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-12">
            {grouped.map((g) => (
              <div key={g.cat}>
                <h2 className="text-xl">{g.cat}</h2>
                <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
                  {g.items.map((h) => (
                    <li key={h.slug} className="bg-surface">
                      <Link
                        href={`/hospitals/${h.slug}`}
                        className="block px-5 py-4 transition-colors hover:bg-paper-2"
                      >
                        <div className="font-medium text-ink">
                          {h.name}
                          <span className="ml-2 text-[0.85rem] text-faint">
                            {h.nameZh}
                          </span>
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
            <strong>A note on how we choose.</strong> We shortlist a hospital for
            your specific case — not from a fixed list. Hospitals make all
            clinical decisions; we coordinate your care and logistics. Hospital
            affiliations can change, so we confirm the current arrangement when
            you enquire.
          </div>
        </div>
      </section>

      <Consult title="Find the right hospital for you" />
    </>
  );
}
