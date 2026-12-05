import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "علاج CAR-T الخلوي في الصين",
  description:
    "علاج CAR-T في الصين: 7 منتجات معتمدة، وعدد من أكبر التجارب عالميًا، وبجزء بسيط من السعر الأمريكي. الأهلية والتكلفة والعملية.",
  alternates: { canonical: `${site.domain}/ar/treatments/car-t/` },
};

export default function ArabicCarT() {
  return (
    <div dir="rtl">
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            علاج CAR-T الخلوي في الصين
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            الصين من أهم أماكن العالم لتلقي علاج CAR-T لبعض سرطانات الدم — ويمكن
            الحصول عليه بجزء بسيط من السعر الغربي.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <h2>ما هو CAR-T؟</h2>
            <p>
              CAR-T هو نوع من العلاج المناعي. تُجمع خلايا T من المريض، وتُهندس في
              المختبر للتعرف على الخلايا السرطانية ومهاجمتها، ثم تُعاد للمريض.
              ويُستخدم لبعض سرطانات الدم بعد فشل العلاجات الأخرى.
            </p>

            <h2>لماذا الصين؟</h2>
            <ul>
              <li>
                <strong>سبعة منتجات معتمدة</strong> — من بين الأكثر عالميًا.
              </li>
              <li>
                <strong>من أكبر أعداد التجارب السريرية</strong> عالميًا.
              </li>
              <li>
                <strong>جزء بسيط من التكلفة.</strong> الأسعار في الصين نحو
                $140–180 ألفًا، مقارنة بـ $373–475 ألفًا في أمريكا.
              </li>
              <li>
                <strong>سرعة.</strong> يمكن أن يبدأ التحضير خلال نحو 8 أيام.
              </li>
            </ul>

            <h2>التكلفة</h2>
            <p>
              أسعار استرشادية: أكسيكابتاجين نحو $166 ألفًا، وريلمكابتاجين نحو
              $179 ألفًا، ومنتجات BCMA لسرطان النخاع في حدود $159–161 ألفًا.
              السعر النهائي يعتمد على الحالة — نحصل لك على عرض مكتوب مفصل.
            </p>

            <h2>من المؤهل؟</h2>
            <p>
              CAR-T ليس خطًا أولًا لمعظم المرضى؛ فهو عمومًا لمن عاد سرطان الدم
              لديهم أو لم يستجب للعلاج الكيميائي. الأهلية تعتمد على تشخيصك
              ومرحلة المرض وصحتك العامة — ولهذا تكون الخطوة الأولى دائمًا مراجعة
              ملفاتك من أخصائي.
            </p>

            <h2>العملية</h2>
            <ol>
              <li>يراجع الأخصائي ملفاتك ويؤكد الأهلية.</li>
              <li>تُجمع خلايا T من دمك.</li>
              <li>تُهندس خلاياك وتُضاعف في المختبر.</li>
              <li>يُعاد حقن منتج CAR-T في المستشفى.</li>
              <li>تُراقب عن كثب بحثًا عن الأعراض الجانبية.</li>
            </ol>

            <h2>المخاطر والحقيقة</h2>
            <p>
              قد يسبب CAR-T أعراضًا جانبية خطيرة، أبرزها متلازمة إطلاق السيتوكين
              وأعراض عصبية، وتتطلب مراقبة في المستشفى. وهو ليس علاجًا للجميع. إذا
              حدثت مضاعفات بعد عودتك، يجب أن يتمكن طبيبك المحلي من إدارتها.
            </p>

            <div className="note">
              <strong>هذه الصفحة معلومات عامة وليست نصيحة طبية.</strong>{" "}
              المستشفيات والأطباء المرخّصون هم من يقررون الأهلية والتشخيص والعلاج.
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-celadon-deep text-paper">
        <div className="container-p">
          <h2 className="text-3xl text-paper sm:text-4xl">
            تحدث معنا عن علاج CAR-T
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
            أخبرنا بتشخيصك، وسنراجع ملفاتك مع أخصائي ونعطيك تقديرًا مكتوبًا.
          </p>
          <a
            className="btn btn-paper mt-6"
            href={waLink("مرحبًا MedicInChina — أرغب في معلومات عن علاج CAR-T.")}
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
