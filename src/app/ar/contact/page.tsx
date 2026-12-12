import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description:
    "اتصل بـ MedicInChina عبر واتساب أو البريد أو ويشات لاستشارة أولى مجانية حول العلاج الطبي في الصين.",
  alternates: { canonical: `${site.domain}/ar/contact/` },
};

const channels = [
  {
    name: "واتساب",
    value: site.whatsapp,
    href: waLink("مرحبًا MedicInChina — أرغب في استشارة مجانية."),
    hint: "الأسرع — نرد خلال يوم عمل واحد.",
  },
  {
    name: "البريد",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "للملفات والأسئلة الأطول.",
  },
  {
    name: "ويشات",
    value: site.wechat,
    href: null,
    hint: "أضفنا بالمعرّف.",
  },
];

export default function ArabicContact() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">اتصل بنا</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            المحادثة الأولى مجانية وبدون التزام. أخبرنا بما تواجهه وسنخبرك بصدق
            بما يمكننا فعله.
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
              ساعات العمل: {site.hours}
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-2xl">أرسل استفسارًا</h2>
            <p className="mt-2 text-[0.95rem] text-muted">
              شارك فقط ما ترتاح له. يمكن إرسال الملفات الطبية لاحقًا.
            </p>
            <p className="mt-4 text-[0.9rem] text-muted">
              الأسرع: راسلنا مباشرة على واتساب بالزر أعلاه، وسنرد خلال يوم عمل.
            </p>
            <a
              className="btn btn-primary mt-4"
              href={waLink("مرحبًا MedicInChina — أرغب في استشارة مجانية.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              راسلنا على واتساب
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
