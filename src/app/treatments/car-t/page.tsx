import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "CAR-T cell therapy in China",
  description:
    "CAR-T cell therapy in China: 7 approved products, among the most trials worldwide, at a fraction of the U.S. list price. Eligibility, costs, process and risks.",
};

export default function CarT() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            CAR-T cell therapy in China
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            China is one of the world’s leading places to receive CAR-T therapy
            for certain blood cancers — and it can be obtained for a fraction of
            the Western list price. This page explains what CAR-T is, who it is
            for, and what it costs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <h2>What CAR-T is</h2>
            <p>
              CAR-T cell therapy is a form of immunotherapy. A patient’s own T
              cells are collected, engineered in a laboratory to recognise and
              attack cancer cells, and infused back into the patient. It is
              approved for certain relapsed or refractory blood cancers —
              mostly B-cell lymphomas, acute lymphoblastic leukaemia and
              multiple myeloma — after other treatments have failed.
            </p>

            <h2>Why China</h2>
            <ul>
              <li>
                <strong>Seven approved products</strong> — among the most in the
                world, for CD19 (lymphoma/leukaemia) and BCMA (myeloma) targets.
              </li>
              <li>
                <strong>Among the largest number of clinical trials</strong>{" "}
                worldwide, including for solid tumours.
              </li>
              <li>
                <strong>A fraction of the cost.</strong> China’s list prices are
                roughly ¥1–1.3 million (about $140–180K), compared with
                $373–475K for equivalent products in the United States.
              </li>
              <li>
                <strong>Speed.</strong> Preparation can begin in roughly eight
                days once records are in.
              </li>
            </ul>

            <h2>Approved products (indicative list prices)</h2>
          </div>

          <div className="tbl-wrap mt-6 max-w-3xl">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Target</th>
                  <th>Indication</th>
                  <th>List price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Axicabtagene (奕凯达)</td>
                  <td>CD19</td>
                  <td>r/r large B-cell lymphoma</td>
                  <td className="num">~$166K (¥1.20M)</td>
                </tr>
                <tr>
                  <td>Relmacabtagene (倍诺达)</td>
                  <td>CD19</td>
                  <td>r/r LBCL, FL, MCL</td>
                  <td className="num">~$179K (¥1.29M)</td>
                </tr>
                <tr>
                  <td>Equecabtagene (福可苏)</td>
                  <td>BCMA</td>
                  <td>r/r multiple myeloma</td>
                  <td className="num">~$161K (¥1.166M)</td>
                </tr>
                <tr>
                  <td>Inaticabtagene (源瑞达)</td>
                  <td>CD19</td>
                  <td>adult r/r B-ALL</td>
                  <td className="num">~$138K (¥999K)</td>
                </tr>
                <tr>
                  <td>Zevorcabtagene (赛恺泽)</td>
                  <td>BCMA</td>
                  <td>r/r multiple myeloma</td>
                  <td className="num">~$159K (¥1.15M)</td>
                </tr>
                <tr>
                  <td>Ciltacabtagene (卡卫狄)</td>
                  <td>BCMA</td>
                  <td>r/r multiple myeloma</td>
                  <td className="num">2024</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="prose mt-8">
            <p className="text-faint">
              r/r = relapsed or refractory. List prices are not total treatment
              cost and do not reflect every patient’s final bill.
            </p>

            <h2>Who it is for</h2>
            <p>
              CAR-T is not a first-line treatment for most patients. It is
              generally for people whose blood cancer has returned after, or
              not responded to, standard chemotherapy or other treatments.
              Eligibility depends on your exact diagnosis, disease stage, prior
              treatments and overall health — which is why the first step is
              always a specialist review of your records.
            </p>

            <h2>The process in China</h2>
            <ol>
              <li>Specialist reviews your records and confirms eligibility.</li>
              <li>T cells are collected from your blood (leukapheresis).</li>
              <li>Your cells are engineered and multiplied in a lab.</li>
              <li>The CAR-T product is infused back in hospital.</li>
              <li>You are monitored closely for side effects.</li>
            </ol>

            <h2>Risks and reality</h2>
            <p>
              CAR-T can cause serious side effects, most commonly cytokine
              release syndrome (CRS) and neurological effects, which require
              hospital monitoring. It is not a cure for everyone. One practical
              issue matters for patients travelling to China: if complications
              arise after you return home, your local doctor must be able to
              manage them. We discuss this openly before you commit.
            </p>

            <h2>When CAR-T is not right</h2>
            <p>
              If you are not fit to travel, if your condition is better served
              by a therapy available locally, or if the expected benefit does
              not justify the cost and risk, we will say so. We never promise
              an outcome.
            </p>

            <div className="note">
              <strong>This page is general information, not medical advice.</strong>{" "}
              Hospitals and licensed physicians decide eligibility, diagnosis,
              treatment and outcomes.{" "}
              <Link className="link" href="/legal/disclaimer">
                Full disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Consult title="Talk to us about CAR-T" />
    </>
  );
}
