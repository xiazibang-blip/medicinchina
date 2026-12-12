import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getPosts } from "@/lib/posts";
import { hospitals } from "@/lib/hospitals";
import { specialties } from "@/lib/specialties";

export const dynamic = "force-static";

const staticRoutes = [
  "",
  "/ar",
  "/ar/treatments/car-t",
  "/ar/cost",
  "/ar/why-china",
  "/ar/how-it-works",
  "/ar/visa-travel",
  "/ar/medical-tourism",
  "/ar/contact",
  "/ar/hospitals",
  "/ru",
  "/ru/treatments/car-t",
  "/ru/cost",
  "/ru/why-china",
  "/ru/how-it-works",
  "/ru/visa-travel",
  "/ru/medical-tourism",
  "/ru/contact",
  "/ru/hospitals",
  "/why-china",
  "/treatments",
  "/treatments/car-t",
  "/cost",
  "/how-it-works",
  "/hospitals",
  "/best-hospitals",
  "/visa-travel",
  "/insurance",
  "/editorial-guidelines",
  "/medical-tourism",
  "/about",
  "/contact",
  "/faq",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-02T00:00:00Z");
  const pages = staticRoutes.map((route) => ({
    url: `${site.domain}${route === "" ? "" : route + "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const articles = getPosts().map((p) => ({
    url: `${site.domain}/blog/${p.slug}/`,
    lastModified: new Date(p.date + "T00:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const hospitalPages = hospitals.map((h) => ({
    url: `${site.domain}/hospitals/${h.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const specialtyPages = specialties.map((s) => ({
    url: `${site.domain}/best-hospitals/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...articles, ...hospitalPages, ...specialtyPages];
}
