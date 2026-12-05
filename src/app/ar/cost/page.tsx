import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "تكلفة العلاج الطبي في الصين",
  description:
    "كم يكلف العلاج في الصين فعلًا: أسعار العمليات مقارنة بأمريكا، وأسعار الأدوية. بدون أي هامش على الفواتير الطبية.",
  alternates: { canonical: `${site.domain}/ar/cost/` },
};

const procedures = [
  ["جراحة مجازة القلب (CABG)", "$10.5K", "$70–200K"],
  ["استبدال مفصل الورك", "$5.5–10K", "$40–65K"],
  ["استبدال مفصل الركبة", "$10.4K", "$30–50K"],
  ["دمج الفقرات", "$6.5K", "$50–100K"],
  ["دورة أطفال الأنابيب (IVF)", "$4–7K", "$15–25K"],
  ["زراعة الأسنان", "$800–1.8K", "$3–6K"],
  ["قسطرة القلب والدعامة", "$5–8K", "$28–35K"],
  ["استئصال المرارة", "أقل من $2K", "~$10K"],
  ["تكميم المعدة", "$8–10K", "$15–25K"],
  ["الفحص الصحي الشامل", "$500–1,000", "$3–10K"],
];

export default function ArabicCost() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            كم يكلف العلاج في الصين
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            شيئان منفصلان: رسوم المستشفى التي تدفعها له مباشرة، ورسومنا
            التنسيقية. لا نضيف أي هامش على الفواتير الطبية.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">أسعار العمليات مقارنة</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            أسعار استرشادية — تعتمد التكلفة الفعلية على المستشفى والقسم وحالتك.
          </p>
          <div className="tbl-wrap mt-6">
            <table className="tbl">
              <thead>
                <tr>
                  <th>العملية</th>
                  <th>الصين</th>
                  <th>أمريكا</th>
                </tr>
              </thead>
              <tbody>
                {procedures.map(([p, cn, us]) => (
                  <tr key={p}>
                    <td>{p}</td>
                    <td className="num hl-cell">{cn}</td>
                    <td className="num">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-3xl">أسعار الأدوية</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            الفارق الأكبر في الأدوية المتقدمة، خاصة العلاجات الخلوية.
          </p>
          <div className="tbl-wrap mt-6">
            <table className="tbl">
              <thead>
                <tr>
                  <th>الدواء (سعر القائمة)</th>
                  <th>الصين</th>
                  <th>أمريكا</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CAR-T — أكسيكابتاجين (奕凯达)</td>
                  <td className="num hl-cell">~$166K</td>
                  <td className="num">$373K</td>
                </tr>
                <tr>
                  <td>CAR-T — ريلمكابتاجين (倍诺达)</td>
                  <td className="num hl-cell">~$179K</td>
                  <td className="num">$410K</td>
                </tr>
                <tr>
                  <td>CAR-T — BCMA (سرطان النخاع)</td>
                  <td className="num hl-cell">~$159K</td>
                  <td className="num">$465K</td>
                </tr>
                <tr>
                  <td>CAR-T للأورام الصلبة — satri-cel</td>
                  <td className="num hl-cell">~$146K</td>
                  <td className="num">لا مقابل له</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-3xl">رسومنا التنسيقية</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            رسوم تنسيق شفافة تُتفق كتابيًا قبل الالتزام — منفصلة عن رسوم
            المستشفى التي تدفعها مباشرة. لا نضيف أي هامش على الفواتير الطبية،
            وتعتمد الرسوم على حالتك، ونقتبسها بعد فهم ما تحتاجه.
          </p>

          <div className="note mt-10">
            <strong>غير مشمول في أي عرض:</strong> تذاكر الطيران الدولية، ورسوم
            التأشيرة عند الحاجة، والمضاعفات أو الإقامة الممتدة. كل عرض يكون
            مفصّلًا كتابيًا.
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            احصل على تقدير مكتوب لحالتك
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بتشخيصك أو ما تبحث عنه، وسنحصل لك على عرض مكتوب مفصل.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في تقدير للتكلفة.")}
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
