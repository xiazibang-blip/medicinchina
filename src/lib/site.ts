// ============================================================
// Single source of truth for contact details and site metadata.
// Fill in the placeholders below before launch.
// ============================================================

export const site = {
  name: "MedicInChina",
  tagline: "Advanced medical care in China, made clear.",
  domain: "https://medicinchina.com",

  // Google Analytics 4 measurement ID
  gaId: "G-RS2HMZFML0",

  // Formspree form endpoint (e.g. "https://formspree.io/f/xxxxxxx") — fill to
  // enable direct form submission; empty = fall back to email draft.
  formspree: "https://formspree.io/f/maejynba",

  // Contact
  whatsapp: "+86 178 0018 9850", // international format; waLink strips to digits
  email: "xiazibang@gmail.com",
  wechat: "17800189850", // WeChat ID shown to patients
  hours: "Mon–Sat, 9:00–18:00 (Beijing time, UTC+8)",
  company: "MedicInChina", // legal operator name — update when brand/domain changes
} as const;

// WhatsApp deep link with a pre-filled message (no attribution params —
// each page/CTA passes its own optional `text`).
export function waLink(text: string): string {
  const digits = site.whatsapp.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/why-china", label: "Why China" },
  { href: "/treatments", label: "Treatments" },
  { href: "/cost", label: "Cost" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/visa-travel", label: "Visa & travel" },
  { href: "/blog", label: "Library" },
] as const;
