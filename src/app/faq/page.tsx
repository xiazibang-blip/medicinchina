import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers to common questions about medical treatment in China: visas, costs, payment, safety, records, language and more.",
};

const faqs = [
  {
    q: "Do I need a visa for medical treatment in China?",
    a: "Many nationalities can enter visa-free for short stays. Hainan’s visa-free policy explicitly includes medical treatment, and an S2 visa covers longer or repeated treatment. We confirm the right route for your nationality and treatment length.",
  },
  {
    q: "How do I pay?",
    a: "You pay the hospital directly for medical care — we never mark up medical bills. Our coordination fee is separate and transparent. Payment inside China is increasingly card- and app-friendly, and we help you set that up before you arrive.",
  },
  {
    q: "How much does treatment cost?",
    a: "Most major procedures run 40–70% below U.S. prices. The reliable number is a written, itemized quote from the hospital, which we get you before you commit.",
  },
  {
    q: "Is it safe? How do I know the hospital is good?",
    a: "We work within China’s highest-ranked public hospitals — many with dedicated international departments — and accredited private hospitals. We shortlist based on your specific case and can show you rankings and accreditations.",
  },
  {
    q: "Do the doctors speak English?",
    a: "International departments generally do, and we provide a bilingual companion when you need one, so language is not a barrier at any step.",
  },
  {
    q: "Will my insurance cover it?",
    a: "Most international patients self-pay for planned treatment abroad; some insurers cover it under specific plans. We provide the itemized documentation insurers typically ask for.",
  },
  {
    q: "How long will I need to stay?",
    a: "A health check-up takes one to two days. A consultation a few days. Surgery with recovery can be one to four weeks. Complex cell therapy can run longer. We plan the trip around your treatment schedule.",
  },
  {
    q: "What if something goes wrong after I return home?",
    a: "We discuss this before you commit, because it matters. We hand over complete records and discharge summaries, and stay available for follow-up questions. Your local doctor must be able to manage post-treatment care.",
  },
  {
    q: "What do you need from me first?",
    a: "Just a description of your situation. If we proceed, we will ask for your medical records, which we arrange to have translated and reviewed by the right specialist.",
  },
  {
    q: "Are you a hospital or a medical provider?",
    a: "No. We are a coordination and concierge service. Hospitals and licensed physicians make all clinical decisions. We do not diagnose, treat or prescribe.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Frequently asked questions
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-8">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-line pt-6">
                <h2 className="text-xl">{f.q}</h2>
                <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[0.95rem] text-muted">
            Didn’t find your answer?{" "}
            <Link className="link font-medium" href="/contact">
              Ask us directly
            </Link>
          </p>
        </div>
      </section>

      <Consult />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
