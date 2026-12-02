import Link from "next/link";
import type { Post } from "./index";

export const chinaMedicalVisa: Post = {
  slug: "china-medical-visa",
  title: "How to enter China for medical treatment: the visa-free routes and S2",
  description:
    "China has no single medical visa, but several routes in. Visa-free entry, Hainan's medical route, 240-hour transit and the S2 visa — explained.",
  date: "2026-10-26",
  category: "Visa & travel",
  readingTime: "6 min read",
  Body: () => (
    <div className="prose">
      <p>
        One of the most common questions from patients is “what visa do I
        need?” The short answer: China has no single medical visa, but there
        are several ways in, and the right one depends on your nationality and
        how long your treatment takes.
      </p>

      <h2>Visa-free entry (30 days)</h2>
      <p>
        Around 50 nationalities can enter China visa-free for up to 30 days,
        including most of Europe, Australia, New Zealand, Japan, South Korea and
        Canada. Medical treatment is not explicitly listed as a permitted
        purpose — which is worth knowing, though short stays for consultation
        and check-ups are common.
      </p>

      <h2>Hainan visa-free (the medical route)</h2>
      <p>
        Hainan’s 30-day visa-free policy covers 61 countries, including the
        U.S., and <strong>explicitly lists medical treatment</strong> as a
        purpose. This is the route for care at the Boao Lecheng pilot zone,
        where new drugs and devices are available before the rest of China.
      </p>

      <h2>240-hour transit</h2>
      <p>
        If you are transiting through China to a third country, you can stay up
        to 10 days visa-free under the 240-hour transit policy — including for
        U.S. passport holders, who are not on the 30-day list. You need a
        confirmed onward ticket to a third country.
      </p>

      <h2>S2 visa (up to 180 days)</h2>
      <p>
        For longer or repeated treatment, the S2 visa allows up to 180 days. It
        usually requires a hospital invitation letter — which we help arrange —
        and does not require a relative in China.
      </p>

      <h2>Practical notes</h2>
      <ul>
        <li>A 30-day stay can be tight for surgery with recovery. If your treatment is likely to run longer, plan for an S2 visa up front.</li>
        <li>Entry rules change. Before booking, verify at <a href="https://en.nia.gov.cn" target="_blank" rel="noopener noreferrer">en.nia.gov.cn</a> or your nearest Chinese embassy.</li>
      </ul>

      <p>
        Not sure which route fits?{" "}
        <Link href="/contact">Ask us</Link> — we check your nationality against
        the current rules before you book anything.
      </p>
    </div>
  ),
};
