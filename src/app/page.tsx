import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "MedicInChina — Advanced Medical Care in China",
  description:
    "MedicInChina helps international patients arrange advanced medical care in China — CAR-T, specialist treatment and check-ups, with transparent pricing.",
  alternates: {
    canonical: `${site.domain}/`,
    languages: {
      en: `${site.domain}/`,
      ar: `${site.domain}/ar/`,
      ru: `${site.domain}/ru/`,
    },
  },
};

export default function Home() {
  return (
    <>
      {/* ============ Hero ============ */}
      <section className="border-b border-line">
        <div className="container-p grid gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl">
              Advanced medicine in China, coordinated end to end.
            </h1>
            <p className="mt-6 max-w-xl text-[1.13rem] leading-relaxed text-muted">
              MedicInChina arranges hospital matching, written cost
              estimates, visas, translation and care on the ground for
              international patients — so you can focus on getting better, not
              the logistics.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="btn btn-primary"
                href={waLink("Hello MedicInChina — I'd like a free consultation.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start a consultation
              </a>
              <Link className="btn btn-ghost" href="/cost">
                See the numbers
              </Link>
            </div>
          </div>

          {/* Video window */}
          <div className="self-center">
            <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
              <video
                controls
                poster="/videos/promo-poster.jpg"
                preload="metadata"
                className="aspect-video w-full object-cover"
              >
                <source src="/videos/hero-promo.mp4" type="video/mp4" />
              </video>
              <div className="border-t border-line px-5 py-4">
                <p className="text-[0.95rem] font-medium text-ink">
                  Watch: how MedicInChina works
                </p>
                <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                  A 90-second introduction to the journey — from your first
                  question to recovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Cost anchor ============ */}
      <section className="border-b border-line bg-surface">
        <div className="container-p grid gap-6 py-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl">
              Advanced treatment, at a fraction of the price
            </h2>
            <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-muted">
              CAR-T cell therapy — one of China&apos;s strongest offerings — costs
              a fraction of the U.S. list price.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="border-l-2 border-celadon pl-4">
              <p className="text-[0.82rem] text-faint">CAR-T, China</p>
              <p className="num font-display text-3xl text-celadon-deep">
                $100–150K
              </p>
            </div>
            <div className="border-l-2 border-line pl-4">
              <p className="text-[0.82rem] text-faint">Same therapy, U.S.</p>
              <p className="num font-display text-3xl text-muted">$300–850K</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Data band ============ */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-p grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "1.28M",
              l: "international patient visits at China’s major hospitals in 2025",
            },
            {
              n: "+73.6%",
              l: "growth in those visits over three years",
            },
            {
              n: "7",
              l: "CAR-T cell therapies approved in China — among the most worldwide",
            },
            {
              n: "40–70%",
              l: "below U.S. prices for major procedures",
            },
          ].map((s) => (
            <div key={s.l} className="border-l-2 border-celadon pl-4">
              <div className="font-display text-3xl text-ink sm:text-4xl">
                {s.n}
              </div>
              <p className="mt-1.5 text-[0.92rem] leading-snug text-muted">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Why China ============ */}
      <section className="section">
        <div className="container-p">
          <div className="max-w-2xl">
            <h2 className="text-4xl">Why patients choose China</h2>
            <p className="mt-4 text-[1.06rem] leading-relaxed text-muted">
              Not for every condition — but for some, China is simply the better
              choice. Three reasons stand out.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {[
              {
                k: "Cost",
                d: "Major procedures run 40–70% below U.S. prices. CAR-T, in particular, is a fraction of the Western list price.",
                href: "/cost",
              },
              {
                k: "Speed",
                d: "Appointments in days to weeks, not months. Some therapies start in a matter of days once records are in.",
                href: "/why-china",
              },
              {
                k: "Access",
                d: "Treatments that are approved or in wide use in China — CAR-T, new oncology drugs, cell therapies — long before or nowhere near the cost elsewhere.",
                href: "/why-china",
              },
            ].map((c) => (
              <div key={c.k} className="bg-surface p-7">
                <h3 className="text-xl">{c.k}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
                  {c.d}
                </p>
                <Link
                  className="link mt-4 inline-block text-[0.92rem] font-medium"
                  href={c.href}
                >
                  Read more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ How it works ============ */}
      <section className="section bg-surface border-y border-line">
        <div className="container-p">
          <div className="max-w-2xl">
            <h2 className="text-4xl">What we handle, step by step</h2>
            <p className="mt-4 text-[1.06rem] leading-relaxed text-muted">
              One coordinator, from your first question to your follow-up back
              home.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                t: "Free first conversation",
                d: "You tell us your diagnosis or what you’re looking for. We tell you honestly whether China makes sense.",
              },
              {
                t: "Records and diagnosis review",
                d: "We arrange translation of your records and get them in front of the right specialist.",
              },
              {
                t: "Hospital and specialist matching",
                d: "We shortlist hospitals and doctors, then get you a written, itemized cost estimate — before you commit.",
              },
              {
                t: "Second opinion",
                d: "If you want a written or video second opinion before travelling, we arrange it.",
              },
              {
                t: "Visa and travel",
                d: "We prepare the invitation or visa documents you need and help plan the trip.",
              },
              {
                t: "Care on the ground",
                d: "A bilingual companion, transport, accommodation, and help through every appointment.",
              },
              {
                t: "After you return home",
                d: "Records, discharge summaries, and follow-up support for up to twelve months.",
              },
            ].map((s, i) => (
              <li key={s.t} className="border-t-2 border-celadon pt-5">
                <div className="font-display text-2xl text-celadon-deep">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 text-lg">{s.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {s.d}
                </p>
              </li>
            ))}
          </ol>

          <Link className="btn btn-ghost mt-12" href="/how-it-works">
            See the full process
          </Link>
        </div>
      </section>

      {/* ============ Treatments ============ */}
      <section className="section">
        <div className="container-p">
          <div className="max-w-2xl">
            <h2 className="text-4xl">What we arrange</h2>
            <p className="mt-4 text-[1.06rem] leading-relaxed text-muted">
              We focus on the areas where China is genuinely strong — starting
              with advanced cancer therapy.
            </p>
          </div>

          {/* Featured: CAR-T */}
          <div className="mt-10 grid gap-8 border border-line bg-surface p-7 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10">
            <div>
              <h3 className="text-2xl">CAR-T cell therapy</h3>
              <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-muted">
                China has approved seven CAR-T therapies for blood cancers and
                runs among the largest number of CAR-T clinical trials in the
                world — at a fraction of the U.S. list price. We help eligible
                patients understand the option, get a specialist review, and
                arrange treatment.
              </p>
              <Link className="btn btn-primary mt-6" href="/treatments/car-t">
                About CAR-T in China
              </Link>
            </div>
            <div className="border-l-0 border-line pt-5 md:border-l md:pl-8 md:pt-0">
              <p className="text-[0.82rem] font-semibold text-faint">
                What you should know first
              </p>
              <ul className="mt-3 grid gap-2 text-[0.95rem] text-muted">
                <li>Not every patient is eligible.</li>
                <li>A specialist must review your records.</li>
                <li>Results vary; we never promise an outcome.</li>
              </ul>
            </div>
          </div>

          {/* Other treatments — a hierarchy, not identical cards */}
          <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["IVF & fertility", "High-volume, internationally accredited clinics."],
              ["Health check-ups", "Full executive screening in a day or two."],
              ["Traditional Chinese medicine", "Adjunct care and wellness programs."],
              ["Orthopedics & joints", "Hip, knee and spine surgery."],
              ["Cardiac surgery", "Bypass, valves and structural work."],
              ["Proton & heavy-ion therapy", "Advanced radiation for suitable cases."],
            ].map(([t, d]) => (
              <li key={t} className="bg-surface p-6">
                <h4 className="text-lg">{t}</h4>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">
                  {d}
                </p>
                <Link
                  className="link mt-3 inline-block text-[0.9rem] font-medium"
                  href="/treatments"
                >
                  Learn more
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ Honesty ============ */}
      <section className="section bg-paper-2 border-y border-line">
        <div className="container-p grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start">
          <h2 className="text-3xl sm:text-4xl">
            When China is not the right choice
          </h2>
          <div className="grid gap-3 text-[1rem] leading-relaxed text-muted">
            <p>
              We will tell you if we think you should not travel. Some
              conditions are better treated at home, some patients are not fit
              to travel, and no country is the right answer for everything.
            </p>
            <p>
              That honesty is the point of the free first conversation — and
              the reason our first step is always a specialist review of your
              records, not a sales pitch.
            </p>
          </div>
        </div>
      </section>

      {/* ============ Hospitals teaser ============ */}
      <section className="section">
        <div className="container-p grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl">
              Top-ranked hospitals, international departments
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
              We work within China’s highest-ranked public and accredited
              private hospitals, where many have dedicated international
              departments with English-speaking staff.
            </p>
            <Link className="btn btn-ghost mt-6" href="/hospitals">
              See the hospitals
            </Link>
          </div>
          <div className="border border-line bg-surface p-7">
            <p className="font-display text-xl leading-relaxed text-ink">
              “The hospitals Chinese doctors choose when their own families need
              care.”
            </p>
            <p className="mt-3 text-[0.9rem] text-faint">
              That is the bar we use when shortlisting where to send you.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section border-t border-line">
        <div className="container-p">
          <h2 className="text-3xl sm:text-4xl">Common questions</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                q: "Do I need a visa?",
                a: "Many nationalities can enter China visa-free for short stays, and a dedicated visa covers longer treatment. We check your specific case.",
              },
              {
                q: "How do I pay for treatment?",
                a: "You pay the hospital directly — we never mark up medical bills. You pay us a separate, transparent coordination fee.",
              },
              {
                q: "Is my information safe?",
                a: "We treat your records as sensitive medical data and only share them with the hospitals you are being matched to.",
              },
            ].map((f) => (
              <div key={f.q} className="border-t-2 border-celadon pt-4">
                <h3 className="text-lg">{f.q}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
          <Link className="link mt-8 inline-block font-medium" href="/faq">
            All questions
          </Link>
        </div>
      </section>

      <Consult />
    </>
  );
}
