import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Cost of medical treatment in China",
  description:
    "What treatment in China actually costs: procedure prices compared with the US, medicine prices, and our transparent coordination fees. No markups on medical bills.",
};

export default function Cost() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            What treatment in China costs
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Two separate things: the hospital’s fees, which you pay directly to
            the hospital, and our coordination fee. We never mark up medical
            bills — that separation is what keeps our advice straight.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-16">
          {/* Procedures */}
          <div>
            <h2 className="text-3xl">Procedure prices, compared</h2>
            <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
              Indicative ranges. Actual cost depends on the hospital, the
              department, your case and what the package includes.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Procedure</th>
                    <th>China</th>
                    <th>United States</th>
                    <th>Thailand</th>
                    <th>India</th>
                    <th>Singapore</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Heart bypass (CABG)</td>
                    <td className="num hl-cell">$10.5K</td>
                    <td className="num">$70–200K</td>
                    <td className="num">$11K</td>
                    <td className="num">$10K</td>
                    <td className="num">$18.5K</td>
                  </tr>
                  <tr>
                    <td>Hip replacement</td>
                    <td className="num hl-cell">$5.5–10K</td>
                    <td className="num">$40–65K</td>
                    <td className="num">$12K</td>
                    <td className="num">$9K</td>
                    <td className="num">$12K</td>
                  </tr>
                  <tr>
                    <td>Knee replacement</td>
                    <td className="num hl-cell">$10.4K</td>
                    <td className="num">$30–50K</td>
                    <td className="num">$10K</td>
                    <td className="num">$8.5K</td>
                    <td className="num">$13K</td>
                  </tr>
                  <tr>
                    <td>Spinal fusion</td>
                    <td className="num hl-cell">$6.5K</td>
                    <td className="num">$50–100K</td>
                    <td className="num">$7K</td>
                    <td className="num">$5.5K</td>
                    <td className="num">$9K</td>
                  </tr>
                  <tr>
                    <td>IVF cycle</td>
                    <td className="num hl-cell">$4–7K</td>
                    <td className="num">$15–25K</td>
                    <td className="num">$7–10K</td>
                    <td className="num">$3–5K</td>
                    <td className="num">$2.5–5K</td>
                  </tr>
                  <tr>
                    <td>Dental implant</td>
                    <td className="num hl-cell">$800–1.8K</td>
                    <td className="num">$3–6K</td>
                    <td className="num">$2.15K</td>
                    <td className="num">$600</td>
                    <td className="num">$2.5K</td>
                  </tr>
                  <tr>
                    <td>Coronary angioplasty + stent</td>
                    <td className="num hl-cell">$5–8K</td>
                    <td className="num">$28–35K</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                  </tr>
                  <tr>
                    <td>Gallbladder removal</td>
                    <td className="num hl-cell">Under $2K</td>
                    <td className="num">~$10K</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                  </tr>
                  <tr>
                    <td>Gastric sleeve (bariatric)</td>
                    <td className="num hl-cell">$8–10K</td>
                    <td className="num">$15–25K</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                  </tr>
                  <tr>
                    <td>Full health check-up</td>
                    <td className="num hl-cell">$500–1,000</td>
                    <td className="num">$3–10K</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Regional value */}
          <div>
            <h2 className="text-3xl">Who comes to China, and why</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              <div className="border-l-2 border-celadon pl-4">
                <h3 className="text-lg">Russia &amp; the CIS</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  Advanced oncology — CAR-T and proton therapy — that is limited
                  at home, with short, easy travel from Russia.
                </p>
              </div>
              <div className="border-l-2 border-celadon pl-4">
                <h3 className="text-lg">Middle East</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  Access to CAR-T, cell therapy and new drugs at Boao Lecheng
                  that are not available at home, with premium service standards.
                </p>
              </div>
              <div className="border-l-2 border-celadon pl-4">
                <h3 className="text-lg">Southeast Asia</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  Short flights, lower cost, and advanced treatment — CAR-T and
                  complex surgery — not available in most of the region.
                </p>
              </div>
            </div>
          </div>

          {/* Medicine prices */}
          <div>
            <h2 className="text-3xl">Medicine prices</h2>
            <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
              The widest gap is in advanced drugs, especially cell therapies.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Medicine (list price)</th>
                    <th>China</th>
                    <th>United States</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>CAR-T — axicabtagene (奕凯达)</td>
                    <td className="num hl-cell">~$166K (¥1.20M)</td>
                    <td className="num">$373K (Yescarta)</td>
                  </tr>
                  <tr>
                    <td>CAR-T — relmacabtagene (倍诺达)</td>
                    <td className="num hl-cell">~$179K (¥1.29M)</td>
                    <td className="num">$410K (Breyanzi)</td>
                  </tr>
                  <tr>
                    <td>CAR-T — BCMA (multiple myeloma)</td>
                    <td className="num hl-cell">~$159K (¥1.15M)</td>
                    <td className="num">$465K (Carvykti)</td>
                  </tr>
                  <tr>
                    <td>Solid-tumour CAR-T — satri-cel</td>
                    <td className="num hl-cell">~$146K (¥990K)</td>
                    <td className="num">No equivalent</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-faint">
              List prices are not what every patient pays — discounts,
              insurance and procurement vary. Foreign patients generally
              self-pay. We get you a written quote before you commit.
            </p>
          </div>

          {/* Our fee */}
          <div>
            <h2 className="text-3xl">Our coordination fee</h2>
            <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
              Transparent, paid separately from the hospital, and refundable if
              we cannot secure your admission.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Health check-up package</td>
                    <td className="num">¥3,500–4,800 (~$500–670)</td>
                  </tr>
                  <tr>
                    <td>Single specialist consultation</td>
                    <td className="num">¥4,800 (~$670)</td>
                  </tr>
                  <tr>
                    <td>Complex case (oncology, CAR-T)</td>
                    <td className="num">¥8,800–13,800 / $1,200–2,000</td>
                  </tr>
                  <tr>
                    <td>English companion (optional)</td>
                    <td className="num">$150–300 / day</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-faint">
              Hotel, airport transfers and touring are extra — or bundled into a
              medical-plus-travel package.{" "}
              <Link className="link" href="/how-it-works">
                How we work
              </Link>
            </p>
          </div>

          {/* What's not included */}
          <div className="note">
            <strong>Not included in any quote:</strong> international airfare,
            visa fees where applicable, complications or extended stays, and any
            treatment you arrange outside the agreed plan. Every quote is
            itemized in writing.
          </div>
        </div>
      </section>

      <Consult title="Get a written estimate for your case" />
    </>
  );
}
