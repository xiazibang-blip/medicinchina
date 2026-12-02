import Link from "next/link";
import type { Post } from "./index";

export const healthCheckup: Post = {
  slug: "health-checkup-in-china",
  title: "Health check-ups in China: what a full screening costs and covers",
  description:
    "A full executive health screening in China can be completed in one to two days at a fraction of Western prices. What's included, what it costs, and who it suits.",
  date: "2026-10-12",
  category: "Check-ups",
  readingTime: "5 min read",
  Body: () => (
    <div className="prose">
      <p>
        A full health screening is one of the easiest ways to experience the
        standard of Chinese hospital care — fast, thorough, and a fraction of
        what the same battery of tests costs in the U.S. or Europe. It is also
        a low-commitment first step for anyone curious about treatment in China.
      </p>

      <h2>What a full check-up includes</h2>
      <p>
        An executive screening typically bundles bloodwork, imaging (often
        including MRI or low-dose CT options), cardiac assessment and a
        specialist review — completed in one to two days rather than spread
        across weeks of separate appointments.
      </p>

      <h2>What it costs</h2>
      <p>
        The medical portion varies by hospital and package, and is paid directly
        to the hospital. Our coordination fee for a check-up package is
        ¥3,500–4,800, covering hospital matching, booking, translation and a
        bilingual companion. By comparison, a single MRI alone can cost $500–
        3,000 in the U.S.; in China it is around $70.
      </p>

      <h2>Who it suits</h2>
      <ul>
        <li>People who want a thorough screening without a long wait.</li>
        <li>Anyone considering treatment in China who wants to experience the care standard first.</li>
        <li>Travellers combining a check-up with a trip.</li>
      </ul>

      <h2>A sensible first step</h2>
      <p>
        If you are unsure whether China is right for you, a check-up is the
        lowest-risk way to find out — and it can often be paired with{" "}
        <Link href="/medical-tourism">a short trip</Link>.{" "}
        <Link href="/contact">Tell us what you are looking for</Link> and we
        will match you to the right package.
      </p>
    </div>
  ),
};
