import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Treatments we arrange in China",
  description:
    "The treatments SinoHealthBridge coordinates in China: CAR-T cell therapy, IVF, health check-ups, TCM, orthopedics, cardiac surgery, proton and heavy-ion therapy.",
};

const areas = [
  {
    id: "car-t",
    name: "CAR-T cell therapy",
    tag: "Featured",
    body: "China has approved seven CAR-T therapies for blood cancers and runs among the largest number of CAR-T clinical trials worldwide — at a fraction of the U.S. list price. We help eligible patients get a specialist review and arrange treatment.",
    href: "/treatments/car-t",
  },
  {
    id: "ivf",
    name: "IVF & fertility",
    body: "High-volume, internationally accredited centers at a fraction of Western prices. Note that Chinese IVF generally requires a marriage certificate, so we will confirm eligibility with you first.",
  },
  {
    id: "checkup",
    name: "Health check-ups",
    body: "Full executive screening — bloodwork, imaging and specialist review — completed in one to two days. A low-commitment way to experience the standard of care first.",
  },
  {
    id: "tcm",
    name: "Traditional Chinese medicine",
    body: "Acupuncture, herbal medicine and wellness programs, offered alongside conventional care where appropriate.",
  },
  {
    id: "ortho",
    name: "Orthopedics & joints",
    body: "Hip, knee and spine surgery at top-ranked hospitals with high case volumes and short waits.",
  },
  {
    id: "cardiac",
    name: "Cardiac surgery",
    body: "Bypass, valve and structural procedures at leading cardiovascular centers.",
  },
  {
    id: "proton",
    name: "Proton & heavy-ion therapy",
    body: "Advanced radiation for suitable cancers, where precision matters most.",
  },
  {
    id: "boao",
    name: "New drugs & devices (Boao)",
    body: "Access to medicines and devices not yet available elsewhere in China, through Hainan’s Boao Lecheng zone.",
  },
];

export default function Treatments() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            What we arrange
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            We concentrate on the areas where China is genuinely strong. If
            your condition is not on this list, ask anyway — we will tell you
            honestly whether we are the right service for you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {areas.map((a) => (
            <div key={a.id} id={a.id} className="bg-surface p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl">{a.name}</h2>
                {a.tag && (
                  <span className="rounded-full bg-mist px-2.5 py-0.5 text-[0.72rem] font-semibold text-celadon-deep">
                    {a.tag}
                  </span>
                )}
              </div>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                {a.body}
              </p>
              {a.href && (
                <Link
                  className="link mt-4 inline-block font-medium"
                  href={a.href}
                >
                  Read the full guide
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <Consult title="Not sure which treatment fits?" />
    </>
  );
}
