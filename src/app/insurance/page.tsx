import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Insurance for medical treatment in China",
  description:
    "How payment and insurance work for international patients in China: self-pay, international insurance direct billing, and what documentation you need.",
};

export default function Insurance() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Insurance &amp; payment
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            How you pay for treatment in China is different from what you are
            used to at home. Here is what to expect — and what to prepare.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <h2>The reality: most patients self-pay</h2>
            <p>
              Planned treatment abroad is usually not covered by domestic health
              insurance. Most international patients in China pay the hospital
              directly. This is one reason the cost difference matters so much —
              [see the cost comparison](/cost/).
            </p>

            <h2>International insurance</h2>
            <p>
              Some international health insurers and third-party administrators
              have direct-billing arrangements with China&apos;s international
              departments. If you have international cover, we help you submit
              the itemized documentation insurers typically require.
            </p>

            <h2>How payment works with us</h2>
            <ul>
              <li>
                You pay the hospital directly for medical care —{" "}
                <strong>we never mark up medical bills</strong>
              </li>
              <li>Our coordination fee is separate and transparent</li>
              <li>
                Payment inside China is increasingly card- and app-friendly; we
                help you set this up before you arrive
              </li>
            </ul>

            <h2>What to prepare</h2>
            <ul>
              <li>
                Confirm with your insurer whether planned treatment abroad is
                covered
              </li>
              <li>Obtain any pre-authorization your insurer requires</li>
              <li>Keep itemized receipts and reports for claims</li>
            </ul>
          </div>

          <div className="note mt-10">
            <strong>A note on our role.</strong> We coordinate care and provide
            documentation support; we are not an insurance provider and do not
            guarantee any insurer will cover treatment.{" "}
            <Link className="link" href="/legal/disclaimer/">
              Full disclaimer
            </Link>
          </div>
        </div>
      </section>

      <Consult title="Understand your payment options" />
    </>
  );
}
