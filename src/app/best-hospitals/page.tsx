import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";
import { specialties } from "@/lib/specialties";

export const metadata: Metadata = {
  title: "Best hospitals in China by specialty",
  description:
    "China's best hospitals by specialty: cancer, cardiology, orthopedics, neurology, IVF, pediatrics, ophthalmology, TCM and more — for international patients.",
};

export default function BestHospitals() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Best hospitals by specialty
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            China&apos;s leading hospitals, grouped by the specialty you need —
            with the case volume and experience that matter most.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {specialties.map((s) => (
              <Link
                key={s.slug}
                href={`/best-hospitals/${s.slug}/`}
                className="block bg-surface p-6 transition-colors hover:bg-paper-2"
              >
                <h2 className="text-lg leading-snug">{s.name}</h2>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                  {s.description.split(".")[0]}.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Consult />
    </>
  );
}
