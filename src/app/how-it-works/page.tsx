import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How SinoHealthBridge coordinates your treatment in China, step by step — from the free first conversation to follow-up after you return home.",
};

const steps = [
  {
    t: "Free first conversation",
    d: "Tell us your diagnosis or what you are looking for, over WhatsApp, email or a short call. We give you an honest read on whether China makes sense for you — including when it doesn’t.",
  },
  {
    t: "Records and diagnosis review",
    d: "We help you gather and translate your medical records, then put them in front of a specialist who actually treats your condition.",
  },
  {
    t: "Hospital and specialist matching",
    d: "We shortlist hospitals and doctors, and get you a written, itemized cost estimate before you commit to anything.",
  },
  {
    t: "Second opinion",
    d: "If you want confirmation before travelling, we arrange a written or video second opinion.",
  },
  {
    t: "Visa and travel",
    d: "We prepare the invitation letter or visa documents you need, and help you plan the trip around your treatment schedule.",
  },
  {
    t: "Care on the ground",
    d: "A bilingual companion, transport, accommodation and help through every appointment — so you are never alone in an unfamiliar system.",
  },
  {
    t: "Follow-up at home",
    d: "We hand over complete records and discharge summaries, and stay available for follow-up questions for up to twelve months.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">How it works</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            One coordinator, one point of contact, from your first question to
            your follow-up back home.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <ol className="grid gap-10">
            {steps.map((s, i) => (
              <li key={s.t} className="grid gap-4 sm:grid-cols-[3.5rem_1fr]">
                <div className="font-display text-3xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="border-t border-line pt-4">
                  <h2 className="text-xl">{s.t}</h2>
                  <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-muted">
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
            <div>
              <h2 className="text-xl">What we do not do</h2>
              <ul className="mt-3 grid gap-2 text-[0.97rem] text-muted">
                <li>We do not diagnose or treat.</li>
                <li>We do not promise outcomes.</li>
                <li>We do not mark up your medical bills.</li>
                <li>We do not push a hospital that doesn’t fit your case.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl">What it costs</h2>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                A transparent coordination fee, separate from hospital fees you
                pay directly.
              </p>
              <Link className="link mt-3 inline-block font-medium" href="/cost">
                See the fees
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Consult title="Start with a free conversation" />
    </>
  );
}
