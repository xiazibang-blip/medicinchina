import type { Metadata } from "next";
import { Consult } from "@/components/Consult";

export const metadata: Metadata = {
  title: "Medical treatment + tourism in China",
  description:
    "Combine a health check-up or treatment with travel in China. Packaged airport transfers, accommodation and itinerary alongside your care.",
};

const cities = [
  ["Shanghai", "Leading hospitals, easy international travel, world-class dining."],
  ["Beijing", "China’s most renowned hospitals and a deep cultural itinerary."],
  ["Chengdu", "West China Hospital plus Sichuan cuisine and pandas."],
  ["Hangzhou", "Top care near West Lake and a gentler pace."],
  ["Sanya / Hainan", "Boao Lecheng care combined with beach recovery."],
];

export default function MedicalTourism() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Medical treatment + travel
          </h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            A health check-up or a course of treatment doesn’t have to mean a
            bare hospital stay. We combine your care with accommodation,
            transfers and an itinerary — so a medical trip can also be a trip.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl">What a combined trip looks like</h2>
            <ul className="mt-6 grid gap-3 text-[1rem] text-muted">
              {[
                "Airport pickup and a hotel arranged near your hospital",
                "Appointments scheduled around your itinerary, not the other way around",
                "A bilingual companion when you want one",
                "Rest and recovery in a quieter place if your treatment allows it",
              ].map((s) => (
                <li key={s} className="border-l-2 border-celadon pl-4">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-3xl">
            <h2 className="text-3xl">Where people go</h2>
            <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {cities.map(([city, note]) => (
                <div key={city} className="bg-surface p-6">
                  <h3 className="text-lg">{city}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">
                    {note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="note max-w-3xl">
            <strong>A note on priorities.</strong> Treatment comes first. We plan
            tourism only around what your care allows — and never in a way that
            compromises your recovery.
          </div>
        </div>
      </section>

      <Consult title="Plan a combined trip" />
    </>
  );
}
