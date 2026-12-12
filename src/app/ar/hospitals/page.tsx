import type { Metadata } from "next";
import Link from "next/link";
import { hospitals } from "@/lib/hospitals";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "المستشفيات في الصين",
  description:
    "أنواع المستشفيات التي تتعامل معها MedicInChina في الصين: مستشفيات عامة رائدة بأقسام دولية، ومستشفيات خاصة معتمدة.",
  alternates: { canonical: `${site.domain}/ar/hospitals/` },
};

const order = [
  ["Comprehensive", "شاملة"],
  ["Cancer", "السرطان"],
  ["Specialty", "تخصصية"],
  ["International & private", "دولية وخاصة"],
] as const;

export default function ArabicHospitals() {
  const grouped = order.map(([cat, label]) => ({
    cat,
    label,
    items: hospitals.filter((h) => h.category === cat),
  }));

  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">المستشفيات</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            هذه أمثلة على مستوى المستشفيات التي نتعامل معها — أرقى المستشفيات
            الحكومية في الصين والمراكز الخاصة المعتمدة، كثير منها بأقسام دولية.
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
            <strong>ملاحظة حول طريقة اختيارنا.</strong> نرشّح المستشفى لحالتك
            تحديدًا — لا من قائمة ثابتة. المستشفيات تتخذ كل القرارات السريرية،
            ونحن ننسّق رعايتك ولوجستياتك.
          </div>
        </div>
      </section>
    </div>
  );
}
