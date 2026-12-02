import type { Metadata } from "next";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Hospitals in China",
  description:
    "The kinds of hospitals SinoHealthBridge works with in China: top-ranked public hospitals with international departments, and accredited private hospitals.",
};

const groups = [
  {
    label: "Comprehensive, top-ranked",
    items: [
      ["Peking Union Medical College Hospital (北京协和医院)", "Beijing — China’s most renowned general hospital."],
      ["West China Hospital, Sichuan University (华西医院)", "Chengdu — among the highest patient volumes in the world."],
      ["Ruijin Hospital (瑞金医院)", "Shanghai — strong in hematology and cellular therapy."],
      ["Zhongshan Hospital, Fudan University (中山医院)", "Shanghai — leading general and surgical care."],
    ],
  },
  {
    label: "Cancer",
    items: [
      ["Cancer Hospital, CAMS (中国医学科学院肿瘤医院)", "Beijing — a national cancer center."],
      ["Sun Yat-sen University Cancer Center (中山大学肿瘤防治中心)", "Guangzhou — leading oncology and trials."],
      ["Beijing Cancer Hospital (北京大学肿瘤医院)", "Beijing — comprehensive cancer care."],
    ],
  },
  {
    label: "Specialty",
    items: [
      ["Fuwai Hospital (阜外医院)", "Beijing — cardiovascular surgery and cardiology."],
      ["Tiantan Hospital (天坛医院)", "Beijing — neurology and neurosurgery."],
    ],
  },
  {
    label: "International & private",
    items: [
      ["Jiahui International Hospital (上海嘉会国际医院)", "Shanghai — JCI-accredited, built for international patients."],
      ["Boao Lecheng International Medical Tourism Pilot Zone", "Hainan — early access to new drugs and devices."],
    ],
  },
];

export default function Hospitals() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Hospitals</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            These are examples of the standard of hospital we coordinate with —
            China’s highest-ranked public hospitals and accredited private
            centers, many with dedicated international departments.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-12">
            {groups.map((g) => (
              <div key={g.label}>
                <h2 className="text-xl">{g.label}</h2>
                <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
                  {g.items.map(([name, note]) => (
                    <li
                      key={name}
                      className="bg-surface px-5 py-4"
                    >
                      <div className="font-medium text-ink">{name}</div>
                      <div className="mt-0.5 text-[0.92rem] text-muted">{note}</div>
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
