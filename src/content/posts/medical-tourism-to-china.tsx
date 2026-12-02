import Link from "next/link";
import type { Post } from "./index";

export const medicalTourismGuide: Post = {
  slug: "medical-tourism-to-china",
  title: "Medical tourism to China: a practical guide for 2026",
  description:
    "Why patients travel to China for treatment, what it costs, and how to do it safely. Cost comparisons, wait times and the routes in.",
  date: "2026-11-08",
  category: "Guide",
  readingTime: "8 min read",
  Body: () => (
    <div className="prose">
      <p>
        China is quietly becoming a destination for patients who want advanced
        treatment without Western prices or Western waitlists. In 2025, China’s
        major international hospitals recorded about 1.28 million international
        patient visits — up 73.6% in three years. This guide explains the
        honest case for going, and how to do it safely.
      </p>

      <h2>Why patients go</h2>
      <p>Three reasons stand out.</p>
      <ul>
        <li>
          <strong>Cost.</strong> Most major procedures run 40–70% below U.S.
          prices. The gap is widest for advanced therapies such as CAR-T.
        </li>
        <li>
          <strong>Speed.</strong> Appointments in days to weeks, not months.
        </li>
        <li>
          <strong>Access.</strong> Some therapies are approved or in wide
          clinical use in China earlier than elsewhere.
        </li>
      </ul>

      <h2>What it costs</h2>
      <p>
        A few comparisons: a hip replacement is roughly $5.5–10K in China
        against $40–65K in the U.S.; an IVF cycle $4–7K against $15–25K; an MRI
        around $70 against $500–3,000. The reliable number is always a written,
        itemized quote from the hospital —{" "}
        <Link href="/cost">see our full cost comparison</Link>.
      </p>

      <h2>How to get in</h2>
      <p>
        There is no single “medical visa,” but several routes work. Hainan’s
        visa-free policy explicitly lists medical treatment and covers 61
        countries, including the U.S. The S2 visa allows up to 180 days for
        longer treatment. We confirm the right route for your case —{" "}
        <Link href="/visa-travel">read the visa guide</Link>.
      </p>

      <h2>Doing it safely</h2>
      <ul>
        <li>Work within top-ranked public hospitals or accredited private hospitals.</li>
        <li>Get a specialist review of your records before you travel.</li>
        <li>Get a written, itemized quote — and be wary of anyone who guarantees an outcome.</li>
        <li>Plan for what happens after you return home.</li>
      </ul>

      <h2>Is it right for you?</h2>
      <p>
        China is not the answer for every condition, and we will tell you when
        it is not. That honesty is the point of the first conversation.{" "}
        <Link href="/contact">Talk to us</Link> and find out.
      </p>
    </div>
  ),
};
