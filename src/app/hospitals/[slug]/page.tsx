import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Consult } from "@/components/Consult";
import { hospitals, getHospital } from "@/lib/hospitals";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return hospitals.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = getHospital(slug);
  if (!h) return {};
  return {
    title: `${h.name} (${h.nameZh})`,
    description: `${h.name} — ${h.tagline}. ${h.about.split(".")[0]}. Specialties: ${h.specialties.join(", ")}.`,
    alternates: { canonical: `${site.domain}/hospitals/${h.slug}/` },
    openGraph: {
      title: `${h.name} — ${h.city}`,
      description: h.tagline,
      url: `${site.domain}/hospitals/${h.slug}`,
      type: "article",
    },
  };
}

export default async function HospitalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const h = getHospital(slug);
  if (!h) notFound();

  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <Link href="/hospitals" className="link text-[0.9rem] font-medium">
            Hospitals
          </Link>
          <h1 className="mt-4 text-3xl leading-tight sm:text-[2.75rem]">
            {h.name}
          </h1>
          <p className="mt-2 font-display text-lg text-celadon-deep">{h.nameZh}</p>
          <p className="mt-3 text-[1.02rem] text-muted">
            {h.city} · {h.category}
          </p>
          <p className="mt-4 text-[1.15rem] leading-relaxed text-ink">{h.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="prose">
            <p>{h.about}</p>
          </div>

          <h2 className="mt-12 text-2xl">Specialties</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {h.specialties.map((s) => (
              <li key={s} className="border-l-2 border-celadon pl-3 text-muted">
                {s}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl">International patients</h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">
            {h.international}
          </p>

          <div className="note mt-10">
            <strong>How we choose.</strong> We shortlist a hospital for your
            specific case, not from a fixed list. Hospitals make all clinical
            decisions; we coordinate your care and logistics.{" "}
            <Link className="link" href="/how-it-works">
              See how we work
            </Link>
          </div>
        </div>
      </section>

      <Consult title={`Get care at ${h.name}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Hospital",
            name: h.name,
            alternateName: h.nameZh,
            url: `${site.domain}/hospitals/${h.slug}/`,
            description: h.about,
            address: {
              "@type": "PostalAddress",
              addressLocality: h.city,
              addressCountry: "CN",
            },
            medicalSpecialty: h.specialties,
          }),
        }}
      />
    </>
  );
}
