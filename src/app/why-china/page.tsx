import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Why China for medical treatment",
  description:
    "The honest case for China: cost, speed and access to advanced therapies like CAR-T. With comparison tables against the US, Thailand, India and Singapore.",
};

export default function WhyChina() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Why patients are looking to China
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            China is not the answer for every condition — and we will tell you
            when it is not. But for a growing number of patients, it offers a
            combination that is hard to find anywhere else: advanced therapies
            at a fraction of Western prices, with far shorter waits.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-16">
          {/* Cost */}
          <div>
            <h2 className="text-3xl">Cost</h2>
            <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
              For most major procedures, China runs 40–70% below U.S. prices.
              The gap is widest for advanced therapies.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Procedure</th>
                    <th>China</th>
                    <th>United States</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>CAR-T cell therapy (list price)</td>
                    <td className="num hl-cell">$140–180K</td>
                    <td className="num">$373–475K</td>
                  </tr>
                  <tr>
                    <td>Heart bypass (CABG)</td>
                    <td className="num hl-cell">~$10.5K</td>
                    <td className="num">$70–200K</td>
                  </tr>
                  <tr>
                    <td>Hip replacement</td>
                    <td className="num hl-cell">$5.5–10K</td>
                    <td className="num">$40–65K</td>
                  </tr>
                  <tr>
                    <td>Knee replacement</td>
                    <td className="num hl-cell">~$10.4K</td>
                    <td className="num">$30–50K</td>
                  </tr>
                  <tr>
                    <td>IVF cycle</td>
                    <td className="num hl-cell">$4–7K</td>
                    <td className="num">$15–25K</td>
                  </tr>
                  <tr>
                    <td>Dental implant</td>
                    <td className="num hl-cell">$800–1.8K</td>
                    <td className="num">$3–6K</td>
                  </tr>
                  <tr>
                    <td>MRI scan</td>
                    <td className="num hl-cell">~$70</td>
                    <td className="num">$500–3,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-faint">
              Ranges are indicative, exclude airfare and accommodation, and vary
              by hospital, department and case complexity. A written, itemized
              hospital quote is the reliable figure.{" "}
              <Link className="link" href="/cost">
                Full cost breakdown
              </Link>
            </p>
          </div>

          {/* Speed */}
          <div>
            <h2 className="text-3xl">Speed</h2>
            <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
              Public systems in the UK, Canada and parts of Europe can mean
              months of waiting. China’s top hospitals run at very high volume,
              and international departments are built to move quickly.
            </p>
            <ul className="mt-6 grid max-w-2xl gap-3 text-[1rem] text-muted">
              <li className="border-l-2 border-celadon pl-4">
                Specialist appointments in <strong className="text-ink">days to weeks</strong>, not months.
              </li>
              <li className="border-l-2 border-celadon pl-4">
                Some CAR-T programs can begin preparation in roughly{" "}
                <strong className="text-ink">8 days</strong> once records are in.
              </li>
              <li className="border-l-2 border-celadon pl-4">
                Health check-ups completed in{" "}
                <strong className="text-ink">one to two days</strong>.
              </li>
            </ul>
          </div>

          {/* Access */}
          <div>
            <h2 className="text-3xl">Access</h2>
            <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
              Some therapies are approved or in wide clinical use in China
              earlier — or at a dramatically lower cost — than elsewhere.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Treatment</th>
                    <th>Status in China</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>CAR-T for blood cancers</td>
                    <td>7 approved products, among the most globally</td>
                  </tr>
                  <tr>
                    <td>Solid-tumour CAR-T (gastric cancer)</td>
                    <td>Approved — satri-cel, ~¥990K (~$146K)</td>
                  </tr>
                  <tr>
                    <td>New oncology drugs &amp; devices</td>
                    <td>~530 introduced at Hainan’s Boao Lecheng zone</td>
                  </tr>
                  <tr>
                    <td>Cell &amp; gene therapy</td>
                    <td>Among the largest number of trials worldwide</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Service comparison */}
          <div>
            <h2 className="text-3xl">How China compares as a destination</h2>
            <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
              A fair look at the region’s main medical-travel destinations.
            </p>
            <div className="tbl-wrap mt-6">
              <table className="tbl">
                <thead>
                  <tr>
                    <th></th>
                    <th>China</th>
                    <th>Thailand</th>
                    <th>India</th>
                    <th>Singapore</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cost</td>
                    <td className="hl-cell">Low</td>
                    <td>Mid</td>
                    <td>Lowest</td>
                    <td>Highest</td>
                  </tr>
                  <tr>
                    <td>Advanced cell &amp; gene therapy</td>
                    <td className="hl-cell">Strong</td>
                    <td>Limited</td>
                    <td>Limited</td>
                    <td>Strong</td>
                  </tr>
                  <tr>
                    <td>English-speaking care</td>
                    <td>International depts</td>
                    <td>Strong</td>
                    <td>Strong</td>
                    <td>Strong</td>
                  </tr>
                  <tr>
                    <td>Dedicated medical visa</td>
                    <td>No (visa-free / S2)</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Wait times</td>
                    <td className="hl-cell">Short</td>
                    <td>Short</td>
                    <td>Short</td>
                    <td>Short</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Consult title="Is China right for your case?" />
    </>
  );
}
