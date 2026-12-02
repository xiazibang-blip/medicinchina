import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Visa & travel for treatment in China",
  description:
    "How to enter China for medical treatment: visa-free entry, the Hainan medical route, 240-hour transit and the S2 visa. Always verify at en.nia.gov.cn.",
};

export default function VisaTravel() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Visa &amp; travel
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            China has no single “medical visa” — but there are several ways in.
            The right route depends on your nationality, how long your treatment
            takes, and where you are being treated.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Stay</th>
                  <th>Who it suits</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="hl-cell">Visa-free entry</td>
                  <td className="num">30 days</td>
                  <td>~50 nationalities, incl. most of Europe, Australia, NZ, Japan, Korea, Canada. Medical not explicitly listed.</td>
                </tr>
                <tr>
                  <td className="hl-cell">Hainan visa-free</td>
                  <td className="num">30 days</td>
                  <td>61 countries, incl. the US. Medical treatment is an explicit purpose — the route for Boao Lecheng care.</td>
                </tr>
                <tr>
                  <td className="hl-cell">240-hour transit</td>
                  <td className="num">10 days</td>
                  <td>55+ countries, incl. the US. Requires a confirmed onward ticket to a third country.</td>
                </tr>
                <tr>
                  <td className="hl-cell">S2 visa</td>
                  <td className="num">up to 180 days</td>
                  <td>Longer or repeated treatment. Usually needs a hospital invitation letter. No relative in China required.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="prose mt-10">
            <h2>Practical notes</h2>
            <ul>
              <li>
                A 30-day stay can be tight for surgery with a recovery period.
                If your treatment is likely to run longer, we plan for an S2
                visa up front.
              </li>
              <li>
                We prepare invitation letters and visa documents as part of
                coordination.
              </li>
              <li>
                Entry rules change. Before booking, verify your specific
                situation at{" "}
                <a href="https://en.nia.gov.cn" target="_blank" rel="noopener noreferrer">
                  en.nia.gov.cn
                </a>{" "}
                or your nearest Chinese embassy.
              </li>
            </ul>

            <h2>Getting around once you’re here</h2>
            <p>
              We arrange airport pickup, transport to and from the hospital, and
              accommodation near your treatment center. Payment inside China is
              increasingly easy for foreign cards and apps, and we help you set
              that up before you arrive.
            </p>
          </div>
        </div>
      </section>

      <Consult title="Check the right route for your case" />
    </>
  );
}
