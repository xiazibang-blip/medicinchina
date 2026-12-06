import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "التأشيرة والسفر للعلاج في الصين",
  description:
    "كيف تدخل الصين للعلاج الطبي: الدخول بدون تأشيرة، ومسار هاينان الطبي، والعبور 240 ساعة، وتأشيرة S2.",
  alternates: { canonical: `${site.domain}/ar/visa-travel/` },
};

const routes = [
  ["الدخول بدون تأشيرة", "30 يومًا", "نحو 50 جنسية، تشمل معظم أوروبا وأستراليا ونيوزيلندا واليابان وكوريا وكندا."],
  ["هاينان بدون تأشيرة", "30 يومًا", "61 دولة تشمل أمريكا — والعلاج الطبي هدف مُدرج صراحةً (مسار بوآو)."],
  ["العبور 240 ساعة", "10 أيام", "55+ دولة تشمل أمريكا — يتطلب تذكرة مؤكدة إلى دولة ثالثة."],
  ["تأشيرة S2", "حتى 180 يومًا", "لعلاج أطول أو متكرر — تتطلب عادةً خطاب دعوة من المستشفى."],
];

export default function ArabicVisa() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">التأشيرة والسفر</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            لا توجد "تأشيرة طبية" واحدة في الصين — لكن هناك عدة طرق للدخول. الطريق
            الصحيح يعتمد على جنسيتك ومدة علاجك ومكان العلاج.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>الطريق</th>
                  <th>الإقامة</th>
                  <th>من يناسبه</th>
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
            <h2>ملاحظات عملية</h2>
            <ul>
              <li>
                إقامة 30 يومًا قد تكون ضيقة لجراحة مع فترة تعافٍ. إذا كان علاجك
                سيطول، نخطط لتأشيرة S2 مسبقًا.
              </li>
              <li>
                نجهّز خطابات الدعوة ومستندات التأشيرة كجزء من التنسيق.
              </li>
              <li>
                القواعد تتغير — تحقق من حالتك في en.nia.gov.cn أو أقرب سفارة
                صينية قبل الحجز.
              </li>
            </ul>

            <h2>التنقل بعد وصولك</h2>
            <p>
              نرتب الاستقبال من المطار، والنقل من وإلى المستشفى، والإقامة قرب
              مركز العلاج.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            تحقق من الطريق الصحيح لحالتك
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بجنسيتك وعلاجك، وسنؤكد لك الطريق الصحيح قبل أي حجز.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في معرفة التأشيرة المناسبة.")}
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
