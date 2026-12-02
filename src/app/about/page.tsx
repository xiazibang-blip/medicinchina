import type { Metadata } from "next";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "About us",
  description:
    "SinoHealthBridge is a coordination and concierge service for international patients seeking advanced medical care in China.",
};

const values = [
  {
    t: "Honesty first",
    d: "Our first job is to tell you whether China is the right choice — including when it is not.",
  },
  {
    t: "No markups on care",
    d: "You pay the hospital directly. Our fee is separate, transparent, and agreed up front.",
  },
  {
    t: "You are the patient, not the transaction",
    d: "We shortlist hospitals for your case, not for a commission from a hospital.",
  },
  {
    t: "Real expectations",
    d: "We never promise outcomes. We promise process, clarity and honest information.",
  },
];

export default function About() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">About us</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            SinoHealthBridge exists to make one hard thing simple: getting
            advanced medical care in China when it is genuinely the best choice
            for you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <p>
              Medical travel is stressful even before you add language,
              unfamiliar hospitals and a health system you don’t understand. Our
              role is to remove that stress — matching you with the right
              specialist, putting real costs in writing, and staying beside you
              through treatment.
            </p>
            <p>
              We are a coordination and concierge service, not a hospital and
              not a medical provider. The doctors and hospitals we connect you
              with make every clinical decision. We make the process around them
              clear, safe and human.
            </p>

            <h2>How we are structured</h2>
            <p>
              A team on the ground in China handles hospitals, logistics and
              in-person support; our online team handles enquiries, records and
              follow-up. You have one point of contact throughout.
            </p>

            <h2>What we believe</h2>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.t} className="bg-surface p-6">
                <h3 className="text-lg">{v.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {v.d}
                </p>
              </div>
            ))}
          </div>

          <div className="note mt-10">
            <strong>Full disclosure.</strong> We are not a medical facility. We
            do not diagnose, treat, prescribe or guarantee any outcome. See our{" "}
            <a className="link" href="/legal/disclaimer">
              disclaimer
            </a>
            .
          </div>
        </div>
      </section>

      <Consult title="Talk to us" />
    </>
  );
}
