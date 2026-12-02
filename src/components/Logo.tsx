import Link from "next/link";

export function BridgeMark({
  className = "h-6 w-auto",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 26" className={className} aria-hidden="true" fill="none">
      <line
        x1="2"
        y1="21.5"
        x2="38"
        y2="21.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M7 21.5 C 7 7, 33 7, 33 21.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="4.4" r="2.1" fill="var(--color-seal)" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="SinoHealthBridge — home"
    >
      <span className="text-celadon transition-colors group-hover:text-celadon-deep">
        <BridgeMark className="h-7 w-auto" />
      </span>
      <span className="font-display text-[1.18rem] font-semibold tracking-tight text-ink">
        SinoHealth<span className="text-celadon">Bridge</span>
      </span>
    </Link>
  );
}
