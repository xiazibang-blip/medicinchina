import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SinoHealthBridge on WhatsApp, by email, WeChat or Telegram for a free first consultation about medical care in China.",
};

export default function Contact() {
  const channels = [
    {
      name: "WhatsApp",
      value: site.whatsapp,
      href: waLink("Hello SinoHealthBridge — I'd like a free consultation."),
      hint: "Fastest — we reply within one business day.",
    },
    {
      name: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      hint: "For records and longer questions.",
    },
    {
      name: "WeChat",
      value: site.wechat,
      href: null,
      hint: "Add us by ID.",
    },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className="container-p max-w-3xl py-16 lg:py-20">
          <h1 className="text-4xl leading-tight sm:text-5xl">Contact us</h1>
          <p className="mt-5 text-[1.15rem] leading-relaxed text-muted">
            The first conversation is free and without obligation. Tell us what
            you are facing and we will tell you honestly what we can do.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-p grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-4">
            {channels.map((c) => {
              const inner = (
                <div className="rounded-lg border border-line bg-surface p-5">
                  <div className="text-[0.82rem] font-semibold text-faint">
                    {c.name}
                  </div>
                  <div className="mt-1 font-medium text-ink">{c.value}</div>
                  <div className="mt-1 text-[0.88rem] text-muted">{c.hint}</div>
                </div>
              );
              return c.href ? (
                <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
                  {inner}
                </a>
              ) : (
                <div key={c.name}>{inner}</div>
              );
            })}
            <p className="text-[0.85rem] leading-relaxed text-faint">
              Hours: {site.hours}
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-2xl">Send an enquiry</h2>
            <p className="mt-2 text-[0.95rem] text-muted">
              Share only what you are comfortable with. Medical records can come
              later.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
