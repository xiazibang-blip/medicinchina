import type { Metadata } from "next";
import Link from "next/link";
import { Consult } from "@/components/Consult";
import { getPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Library",
  description:
    "Guides on medical treatment in China: costs, visas, CAR-T therapy, health check-ups and more.",
};

export default function Blog() {
  const posts = getPosts();

  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Library</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            Practical guides on treatment in China — written to help you decide,
            not to sell you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p max-w-3xl">
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
            {posts.map((p) => (
              <article key={p.slug} className="bg-surface p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[0.8rem] font-semibold text-celadon-deep">
                    {p.category}
                  </span>
                  <span className="text-[0.8rem] text-faint">
                    {formatDate(p.date)}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="text-ink transition-colors hover:text-celadon-deep"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-2xl text-[0.98rem] leading-relaxed text-muted">
                  {p.description}
                </p>
                <Link
                  className="link mt-3 inline-block text-[0.9rem] font-medium"
                  href={`/blog/${p.slug}`}
                >
                  Read
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Consult />
    </>
  );
}
