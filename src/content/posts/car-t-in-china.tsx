import Link from "next/link";
import type { Post } from "./index";

export const carTInChina: Post = {
  slug: "car-t-in-china",
  title: "CAR-T in China: cost, eligibility and what to expect",
  description:
    "China has approved seven CAR-T therapies and runs among the most trials worldwide — at a fraction of the U.S. list price. What patients should know before travelling.",
  date: "2026-11-18",
  category: "Treatments",
  readingTime: "7 min read",
  Body: () => (
    <div className="prose">
      <p>
        CAR-T cell therapy has moved from experimental to standard-of-care for
        certain blood cancers — and China is now one of the few places in the
        world where it is both widely available and comparatively affordable.
        This guide covers what CAR-T is, who it is for, what it costs, and what
        you should weigh before travelling.
      </p>

      <h2>What CAR-T is</h2>
      <p>
        CAR-T is a form of immunotherapy. A patient’s own T cells are collected,
        engineered in a laboratory to recognise and attack cancer cells, and
        infused back into the patient. The entire process — collection,
        manufacturing and infusion — happens over a few weeks.
      </p>

      <h2>Why patients look to China</h2>
      <ul>
        <li>
          <strong>Seven approved products.</strong> China has approved CAR-T
          therapies targeting CD19 (for B-cell lymphomas and acute lymphoblastic
          leukaemia) and BCMA (for multiple myeloma).
        </li>
        <li>
          <strong>Scale.</strong> China runs among the largest number of CAR-T
          clinical trials in the world, including trials for solid tumours.
        </li>
        <li>
          <strong>Cost.</strong> List prices in China are roughly ¥1–1.3 million
          (about $140–180K), compared with $373–475K for equivalent products in
          the United States.
        </li>
      </ul>

      <h2>What it costs</h2>
      <p>
        A few indicative list prices: axicabtagene (奕凯达) at about ¥1.20M,
        relmacabtagene (倍诺达) at about ¥1.29M, and BCMA-targeted products for
        multiple myeloma in the ¥1.15–1.166M range. A solid-tumour CAR-T for
        gastric cancer (satri-cel) is priced around ¥990K.
      </p>
      <p>
        Remember that list price is not the final bill. Foreign patients
        generally self-pay, and the total includes hospital stay, monitoring and
        possible treatment for side effects. Get an itemized written quote
        before you commit.
      </p>

      <h2>Who is eligible</h2>
      <p>
        CAR-T is generally for people whose blood cancer has returned after, or
        not responded to, standard chemotherapy or other treatments. It is not
        a first-line option for most patients. Eligibility depends on your
        exact diagnosis, disease stage, prior treatments and overall health —
        which is why the first step is a specialist review of your records.
      </p>

      <h2>Risks to understand</h2>
      <p>
        CAR-T can cause serious side effects — most commonly cytokine release
        syndrome (CRS) and neurological effects — which require hospital
        monitoring. It is not a cure for everyone. One practical issue matters
        for anyone travelling: if complications arise after you return home,
        your local doctor must be able to manage them.
      </p>

      <h2>The honest question</h2>
      <p>
        CAR-T in China can be a strong option for the right patient. It is not
        the right option for everyone. A specialist review of your records is
        the only way to know —{" "}
        <Link href="/contact">start with a free conversation</Link> and we will
        help you find out.
      </p>
    </div>
  ),
};
