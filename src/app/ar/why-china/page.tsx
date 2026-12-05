import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "لماذا الصين للعلاج الطبي",
  description:
    "الحجة الصادقة لاختيار الصين: التكلفة والسرعة والوصول إلى علاجات متقدمة مثل CAR-T.",
  alternates: { canonical: `${site.domain}/ar/why-china/` },
};

export default function ArabicWhyChina() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            لماذا يبحث المرضى عن الصين
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            الصين ليست الحل لكل حالة — وسنخبرك بصدق عندما لا تكون كذلك. لكن لعدد
            متزايد من المرضى، تقدم مزيجًا يصعب إيجاده في أي مكان آخر: علاجات
            متقدمة بجزء بسيط من الأسعار الغربية، وبانتظار أقصر بكثير.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <h2 className="text-3xl">التكلفة</h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
            معظم العمليات الكبرى أرخص بنسبة 40–70% من أسعار أمريكا، والفارق
            الأكبر في العلاجات المتقدمة.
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
                <tr>
                  <td>علاج CAR-T</td>
                  <td className="num hl-cell">$140–180K</td>
                  <td className="num">$373–475K</td>
                </tr>
                <tr>
                  <td>جراحة مجازة القلب</td>
                  <td className="num hl-cell">~$10.5K</td>
                  <td className="num">$70–200K</td>
                </tr>
                <tr>
                  <td>استبدال مفصل الورك</td>
                  <td className="num hl-cell">$5.5–10K</td>
                  <td className="num">$40–65K</td>
                </tr>
                <tr>
                  <td>أطفال الأنابيب IVF</td>
                  <td className="num hl-cell">$4–7K</td>
                  <td className="num">$15–25K</td>
                </tr>
                <tr>
                  <td>الرنين المغناطيسي MRI</td>
                  <td className="num hl-cell">~$70</td>
                  <td className="num">$500–3,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-12 text-3xl">السرعة</h2>
          <ul className="mt-6 grid max-w-2xl gap-3 text-[1rem] text-muted">
            <li className="border-l-2 border-celadon pl-4">
              مواعيد الأخصائيين خلال <strong className="text-ink">أيام إلى أسابيع</strong>، لا شهور.
            </li>
            <li className="border-l-2 border-celadon pl-4">
              بعض برامج CAR-T تبدأ خلال نحو{" "}
              <strong className="text-ink">8 أيام</strong> بعد تسليم الملفات.
            </li>
            <li className="border-l-2 border-celadon pl-4">
              الفحوصات الشاملة خلال{" "}
              <strong className="text-ink">يوم إلى يومين</strong>.
            </li>
          </ul>

          <h2 className="mt-12 text-3xl">الوصول</h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
            بعض العلاجات معتمدة أو مستخدمة على نطاق واسع في الصين قبل غيرها — أو
            بكلفة أقل بكثير.
          </p>
          <ul className="mt-5 grid max-w-2xl gap-2 text-[1rem] text-muted">
            <li>7 منتجات CAR-T معتمدة — من بين الأكثر عالميًا</li>
            <li>CAR-T للأورام الصلبة (سرطان المعدة) معتمد</li>
            <li>نحو 530 دواءً وجهازًا جديدًا في منطقة بوآو</li>
            <li>من أكبر أعداد تجارب الخلايا والجينات عالميًا</li>
          </ul>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            هل الصين مناسبة لحالتك؟
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بتشخيصك، وسنخبرك بصدق إن كانت الصين الخيار المناسب لك.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في معرفة إن كانت الصين مناسبة لي.")}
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
