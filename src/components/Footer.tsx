import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { Logo } from "./Logo";

const treatments = [
  { href: "/treatments/car-t", label: "CAR-T cell therapy" },
  { href: "/treatments#ivf", label: "IVF & fertility" },
  { href: "/treatments#checkup", label: "Health check-ups" },
  { href: "/treatments#tcm", label: "Traditional Chinese medicine" },
  { href: "/medical-tourism", label: "Medical + tourism" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="container-p py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-muted">
              Coordination and concierge service for international patients
              seeking advanced medical care in China.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                className="link w-fit"
                href={waLink("Hello MedicInChina.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a className="link w-fit" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>

          <nav aria-label="Explore">
            <h3 className="text-[0.82rem] font-semibold tracking-wide text-faint">
              Explore
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {[
                { href: "/why-china", label: "Why China" },
                { href: "/cost", label: "Cost comparison" },
                { href: "/how-it-works", label: "How it works" },
                { href: "/hospitals", label: "Hospitals" },
                { href: "/best-hospitals", label: "Best by specialty" },
                { href: "/visa-travel", label: "Visa & travel" },
                { href: "/insurance", label: "Insurance & payment" },
                { href: "/faq", label: "FAQ" },
              ].map((l) => (
                <li key={l.href}>
                  <Link className="link text-[0.95rem]" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Treatments">
            <h3 className="text-[0.82rem] font-semibold tracking-wide text-faint">
              Treatments
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {treatments.map((l) => (
                <li key={l.href}>
                  <Link className="link text-[0.95rem]" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-[0.82rem] font-semibold tracking-wide text-faint">
              Company
            </h3>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <Link className="link text-[0.95rem]" href="/about">
                  About us
                </Link>
              </li>
              <li>
                <Link className="link text-[0.95rem]" href="/editorial-guidelines">
                  Editorial guidelines
                </Link>
              </li>
              <li>
                <Link className="link text-[0.95rem]" href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="link text-[0.95rem]" href="/blog">
                  Library
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="text-[0.85rem] leading-relaxed text-faint">
            MedicInChina is a coordination and concierge service, not a
            medical provider. We do not diagnose, treat, or prescribe.
            Hospitals and licensed physicians make all clinical decisions.
          </p>
          <div className="mt-4 flex flex-col gap-3 text-[0.85rem] text-faint sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 {site.name}. All rights reserved.</span>
            <div className="flex gap-5">
              <Link className="link" href="/legal/disclaimer">
                Disclaimer
              </Link>
              <Link className="link" href="/legal/privacy">
                Privacy
              </Link>
              <Link className="link" href="/legal/terms">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
