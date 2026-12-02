import type { ReactNode } from "react";
import { site, waLink } from "@/lib/site";

export function Consult({
  title = "Get a free first consultation",
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <section className="section bg-celadon-deep text-paper">
      <div className="container-p">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <h2 className="text-3xl text-paper sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-paper/75">
              {children ?? (
                <>
                  Tell us your diagnosis or what you are looking for. We&apos;ll
                  explain whether China is the right choice for you, what it
                  would cost, and the next step — with no obligation.
                </>
              )}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              className="btn btn-paper"
              href={waLink("Hello SinoHealthBridge — I'd like a free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
            </a>
            <a
              className="btn btn-ghost border-paper/40 text-paper hover:border-paper hover:text-paper"
              href={`mailto:${site.email}`}
            >
              Email us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
