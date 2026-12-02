import type { ComponentType } from "react";
import { carTInChina } from "./car-t-in-china";
import { medicalTourismGuide } from "./medical-tourism-to-china";
import { chinaMedicalVisa } from "./china-medical-visa";
import { healthCheckup } from "./health-checkup-in-china";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: string;
  readingTime: string;
};

export type Post = PostMeta & { Body: ComponentType };

export const posts: Post[] = [
  carTInChina,
  medicalTourismGuide,
  chinaMedicalVisa,
  healthCheckup,
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
