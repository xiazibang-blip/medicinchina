import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Editorial guidelines",
  description:
    "How MedicInChina produces and reviews its content: sourcing, accuracy, medical review and corrections.",
};

export default function EditorialGuidelines() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Editorial guidelines
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            How we write and review what you read here — so you can judge its
            reliability for yourself.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <h2>Our commitments</h2>
            <ul>
              <li>
                <strong>Accuracy over sales.</strong> We would rather tell you
                China is not right for your case than overstate a benefit.
              </li>
              <li>
                <strong>Source everything.</strong> Prices, rankings and policy
                facts come from public sources — hospital lists, government
                data, published reports — and are presented as indicative.
              </li>
              <li>
                <strong>No guaranteed outcomes.</strong> We never promise a
                treatment result, and we say so throughout.
              </li>
            </ul>

            <h2>How we handle medical information</h2>
            <p>
              This site is general information, not medical advice. Clinical
              decisions are made by hospitals and licensed physicians. Where we
              describe treatments, we aim to state what is approved and in use,
              and to flag where a specialist must decide.
            </p>

            <h2>Prices and figures</h2>
            <p>
              Costs on this site are indicative ranges and change over time. The
              reliable number is always a written, itemized quote from the
              hospital, which we obtain before you commit.
            </p>

            <h2>Corrections</h2>
            <p>
              If you find something inaccurate, [tell us](/contact/) and we will
              correct it promptly.
            </p>
          </div>
        </div>
      </section>

      <Consult title="A question about our content?" />
    </>
  );
}
