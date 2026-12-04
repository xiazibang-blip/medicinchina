import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Consult } from "@/components/Consult";
import { specialties, getSpecialty } from "@/lib/specialties";
import { getHospital, type Hospital } from "@/lib/hospitals";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getSpecialty(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.description,
    alternates: { canonical: `${site.domain}/best-hospitals/${s.slug}/` },
    openGraph: {
      title: s.name,
      description: s.description,
      url: `${site.domain}/best-hospitals/${s.slug}`,
      type: "article",
    },
  };
}

export default async function SpecialtyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getSpecialty(slug);
  if (!s) notFound();
  const hs = s.hospitalSlugs
    .map(getHospital)
    .filter((h): h is Hospital => h !== undefined);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <Link href="/best-hospitals" className="link text-[0.9rem] font-medium">
            Best hospitals by specialty
          </Link>
          <h1 className="mt-4 text-3xl leading-tight sm:text-[2.6rem]">
            {s.name}
          </h1>
          <p className="mt-4 text-[1.1rem] leading-relaxed text-muted">
            {s.description}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
            {hs.map((h) => (
              <Link
                key={h.slug}
                href={`/hospitals/${h.slug}/`}
                className="block bg-surface p-6 transition-colors hover:bg-paper-2"
              >
                <div className="font-medium text-ink">
                  {h.name}
                  <span className="ml-2 text-[0.85rem] text-faint">{h.nameZh}</span>
                </div>
                <div className="mt-0.5 text-[0.9rem] text-faint">
                  {h.city} · {h.category}
                </div>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {h.tagline}
                </p>
              </Link>
            ))}
          </div>

          <div className="note mt-10">
            <strong>How we choose.</strong> We shortlist a hospital for your
            specific case, not from a fixed list. Hospitals make all clinical
            decisions; we coordinate your care and logistics.{" "}
            <Link className="link" href="/how-it-works/">
              See how we work
            </Link>
          </div>
        </div>
      </section>

      <Consult title={`Talk to us about ${s.name.toLowerCase()}`} />
    </>
  );
}
