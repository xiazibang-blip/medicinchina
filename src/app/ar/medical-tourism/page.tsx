import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "العلاج الطبي + السياحة في الصين",
  description:
    "اجمع بين الفحص الصحي أو العلاج والسفر في الصين. نقل من المطار وإقامة وبرنامج رحلة إلى جانب رعايتك.",
  alternates: { canonical: `${site.domain}/ar/medical-tourism/` },
};

const cities = [
  ["شنغهاي", "مستشفيات رائدة، وسفر دولي سهل، ومطاعم عالمية."],
  ["بكين", "أشهر مستشفيات الصين وبرنامج ثقافي غني."],
  ["تشنغدو", "مستشفى غرب الصين مع المطبخ السيتشواني والباندا."],
  ["هانغتشو", "رعاية ممتازة قرب البحيرة الغربية ووتيرة أهدأ."],
  ["سانيا / هاينان", "رعاية بوآو مع التعافي على الشاطئ."],
];

export default function ArabicMedicalTourism() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            العلاج الطبي + السفر
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            لا يعني الفحص الصحي أو دورة العلاج إقامة مملة في المستشفى. نجمع بين
            رعايتك والإقامة والتنقل وبرنامج رحلة — لتصبح الرحلة الطبية رحلة فعلًا.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">كيف تبدو الرحلة المجمعة</h2>
          <ul className="mt-6 grid gap-3 text-[1rem] text-muted">
            <li className="border-l-2 border-celadon pl-4">استقبال من المطار وفندق قرب المستشفى</li>
            <li className="border-l-2 border-celadon pl-4">مواعيد تُرتب حول برنامجك، لا العكس</li>
            <li className="border-l-2 border-celadon pl-4">مرافق ثنائي اللغة عند الحاجة</li>
            <li className="border-l-2 border-celadon pl-4">راحة وتعافٍ في مكان أهدأ إذا سمح علاجك</li>
          </ul>

          <h2 className="mt-12 text-3xl">أين يذهب الناس</h2>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {cities.map(([city, note]) => (
              <div key={city} className="bg-surface p-6">
                <h3 className="text-lg">{city}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{note}</p>
              </div>
            ))}
          </div>

          <div className="note mt-10">
            <strong>ملاحظة عن الأولويات.</strong> العلاج أولًا. نخطط السياحة فقط
            وفق ما يسمح به علاجك — ولا نعرّض تعافيك للخطر أبدًا.
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">خطط لرحلة مجمعة</h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بما تحتاجه، وسنرتب رحلتك الطبية والترفيهية معًا.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في رحلة علاج وسياحة.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            راسلنا على واتساب
          </a>
        </div>
      </section>
    </div>
  );
}
