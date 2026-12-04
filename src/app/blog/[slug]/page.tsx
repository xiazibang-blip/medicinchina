import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Consult } from "@/components/Consult";
import { getPost, getAllSlugs, formatDate } from "@/lib/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${site.domain}/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${site.domain}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="container-p max-w-3xl py-16 lg:py-20">
            <Link href="/blog" className="link text-[0.9rem] font-medium">
              Library
            </Link>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <span className="text-[0.82rem] font-semibold text-celadon-deep">
                {post.category}
              </span>
              <span className="text-[0.82rem] text-faint">
                {formatDate(post.date)}
              </span>
            </div>
            <h1 className="mt-3 text-3xl leading-tight sm:text-[2.75rem]">
              {post.title}
            </h1>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              {post.description}
            </p>
          </div>
        </header>

        <div className="section">
          <div className="container-p max-w-3xl">
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>
        </div>
      </article>

      <Consult />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
