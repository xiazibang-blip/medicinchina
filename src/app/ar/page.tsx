import type { Metadata } from "next";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "MedicInChina — رعاية طبية متقدمة في الصين",
  description:
    "تساعدك MedicInChina في ترتيب الرعاية الطبية المتقدمة في الصين — علاج CAR-T وعلاج الأورام والفحوصات — بأسعار شفافة ودعم بالعربية.",
  alternates: {
    canonical: `${site.domain}/ar/`,
    languages: {
      "en": `${site.domain}/`,
      "ar": `${site.domain}/ar/`,
      "ru": `${site.domain}/ru/`,
    },
  },
};

export default function ArabicHome() {
  return (
    <div dir="rtl">
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-p grid gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-[2.4rem] leading-[1.1] sm:text-5xl">
              طب متقدم في الصين، منسّق من البداية إلى النهاية.
            </h1>
            <p className="mt-6 max-w-xl text-[1.13rem] leading-relaxed text-muted">
              ترتّب MedicInChina مطابقة المستشفى، وتقديرات التكلفة المكتوبة،
              والتأشيرات، والترجمة، والرعاية على الأرض للمرضى الدوليين — لتركّز
              على التعافي بدل التفاصيل اللوجستية.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="btn btn-primary"
                href={waLink("مرحبًا MedicInChina — أرغب في استشارة مجانية.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                ابدأ استشارة مجانية
              </a>
              <Link className="btn btn-ghost" href="/cost">
                اطّلع على التكاليف
              </Link>
            </div>
          </div>

          {/* Cost anchor */}
          <div className="self-center">
            <div className="border border-line bg-surface p-6 sm:p-7">
              <p className="text-[0.82rem] font-semibold text-faint">
                أسعار استرشادية
              </p>
              <dl className="mt-4 grid gap-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-ink">علاج CAR-T في الصين</dt>
                  <dd className="num font-display text-2xl text-celadon-deep">
                    $100–150K
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">نفس العلاج في أمريكا</dt>
                  <dd className="num font-display text-2xl text-muted">
                    $300–850K
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Why China */}
      <section className="section">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">لماذا يختار المرضى الصين؟</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {[
              {
                k: "التكلفة",
                d: "العمليات الكبرى أرخص بنسبة 40–70% من أسعار أمريكا، وعلاج CAR-T بجزء بسيط من السعر الغربي.",
              },
              {
                k: "السرعة",
                d: "مواعيد خلال أيام إلى أسابيع، لا شهور. وبعض العلاجات تبدأ خلال أيام بعد تسليم الملفات.",
              },
              {
                k: "الوصول",
                d: "علاجات معتمدة أو مستخدمة على نطاق واسع في الصين — CAR-T وأدوية الأورام الجديدة — قبل غيرها أو بكلفة أقل بكثير.",
              },
            ].map((c) => (
              <div key={c.k} className="bg-surface p-7">
                <h3 className="text-xl">{c.k}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-surface border-y border-line">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">ماذا نتولى عنك، خطوة بخطوة</h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              "محادثة أولى مجانية",
              "مراجعة ملفاتك وتشخيصك",
              "مطابقة المستشفى والأخصائي",
              "رأي طبي ثانٍ",
              "التأشيرة والسفر",
              "الرعاية على الأرض",
              "المتابعة بعد العودة",
            ].map((t, i) => (
              <li key={t} className="border-t-2 border-celadon pt-4">
                <div className="font-display text-2xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 text-lg">{t}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Treatments */}
      <section className="section">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">ما نرتبه</h2>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {[
              "علاج CAR-T للسرطان",
              "علاج الأورام",
              "جراحة القلب",
              "جراحة العظام والمفاصل",
              "أطفال الأنابيب IVF",
              "الفحوصات الشاملة",
              "الطب الصيني التقليدي",
              "أدوية وأجهزة جديدة (بوآو)",
            ].map((t) => (
              <div key={t} className="bg-surface p-5">
                <p className="font-medium text-ink">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">أسئلة شائعة</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                q: "هل أحتاج تأشيرة؟",
                a: "كثير من الجنسيات تدخل الصين بدون تأشيرة لإقامات قصيرة، وتوجد تأشيرة للإقامات الأطول. نتحقق من حالتك تحديدًا.",
              },
              {
                q: "كيف أدفع؟",
                a: "تدفع للمستشفى مباشرة — لا نضيف أي هامش على الفواتير الطبية. رسومنا التنسيقية منفصلة وشفافة.",
              },
              {
                q: "هل معلوماتي آمنة؟",
                a: "نعامل ملفاتك كبيانات طبية حساسة، ولا نشاركها إلا مع المستشفيات التي نطابقك معها.",
              },
            ].map((f) => (
              <div key={f.q} className="border-t-2 border-celadon pt-4">
                <h3 className="text-lg">{f.q}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <h2 className="text-3xl text-paper sm:text-4xl">
                احصل على استشارة أولى مجانية
              </h2>
              <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
                أخبرنا بتشخيصك أو ما تبحث عنه، وسنخبرك بوضوح إن كانت الصين الخيار
                المناسب لك وما التكلفة — دون أي التزام.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                className="btn btn-paper"
                href={waLink("مرحبًا MedicInChina — أرغب في استشارة مجانية.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                راسلنا على واتساب
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
