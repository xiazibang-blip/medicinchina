"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, waLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-p flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[0.92rem] font-medium transition-colors ${
                isActive(item.href)
                  ? "text-celadon-deep"
                  : "text-ink hover:text-celadon-deep"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-3 border-r border-line pr-4">
            <Link href="/" className="text-[0.85rem] font-medium text-celadon-deep">
              EN
            </Link>
            <Link href="/ar/" className="text-[0.85rem] font-medium text-muted hover:text-celadon-deep">
              عربي
            </Link>
            <Link href="/ru/" className="text-[0.85rem] font-medium text-muted hover:text-celadon-deep">
              Рус
            </Link>
          </div>
          <a
            className="btn btn-primary"
            href={waLink("Hello MedicInChina — I'd like a free consultation.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start a consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="rounded-md border border-line px-3 py-1.5 text-[0.9rem] font-medium text-ink lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-paper lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-p flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-2.5 text-[0.95rem] font-medium ${
                  isActive(item.href)
                    ? "bg-mist text-celadon-deep"
                    : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              className="btn btn-primary mt-3 justify-start"
              href={waLink("Hello MedicInChina — I'd like a free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a consultation
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
