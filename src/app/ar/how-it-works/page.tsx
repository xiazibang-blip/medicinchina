import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "كيف نعمل",
  description:
    "كيف تنسّق MedicInChina علاجك في الصين خطوة بخطوة — من المحادثة الأولى المجانية إلى المتابعة بعد العودة.",
  alternates: { canonical: `${site.domain}/ar/how-it-works/` },
};

const steps = [
  ["محادثة أولى مجانية", "أخبرنا بتشخيصك أو ما تبحث عنه عبر واتساب أو البريد. نعطيك رأيًا صادقًا إن كانت الصين مناسبة لك."],
  ["مراجعة ملفاتك وتشخيصك", "نساعدك في جمع ملفاتك وترجمتها، ثم نضعها أمام أخصائي يعالج حالتك فعلًا."],
  ["مطابقة المستشفى والأخصائي", "نرشّح المستشفيات والأطباء، ونحصل لك على تقدير تكلفة مكتوب قبل أي التزام."],
  ["رأي طبي ثانٍ", "إذا أردت تأكيدًا قبل السفر، نرتب رأيًا طبيًا ثانيًا كتابيًا أو عبر فيديو."],
  ["التأشيرة والسفر", "نجهّز خطاب الدعوة أو مستندات التأشيرة، ونساعدك في تخطيط الرحلة."],
  ["الرعاية على الأرض", "مرافق ثنائي اللغة، ونقل، وإقامة، ومساعدة في كل موعد."],
  ["المتابعة بعد العودة", "نسلّمك ملفات كاملة، ونبقى متاحين للمتابعة حتى 12 شهرًا."],
];

export default function ArabicHowItWorks() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">كيف نعمل</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            منسّق واحد، ونقطة اتصال واحدة، من سؤالك الأول إلى متابعتك بعد العودة.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <ol className="grid gap-8">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid gap-4 sm:grid-cols-[3.5rem_1fr]">
                <div className="font-display text-3xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="border-t border-line pt-4">
                  <h2 className="text-xl">{t}</h2>
                  <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-muted">
                    {d}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
            <div>
              <h2 className="text-xl">ما لا نفعله</h2>
              <ul className="mt-3 grid gap-2 text-[0.97rem] text-muted">
                <li>لا نشخّص ولا نعالج.</li>
                <li>لا نعد بنتائج.</li>
                <li>لا نضيف هامشًا على فواتيرك الطبية.</li>
                <li>لا نفرض مستشفى لا يناسب حالتك.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl">الرسوم</h2>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                رسوم تنسيق شفافة، منفصلة عن رسوم المستشفى التي تدفعها مباشرة،
                وتُتفق كتابيًا قبل الالتزام.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            ابدأ بمحادثة مجانية
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بما تواجهه، وسنخبرك بما يمكننا فعله.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في بدء محادثة مجانية.")}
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
