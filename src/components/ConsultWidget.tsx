"use client";

import { useState, type FormEvent } from "react";
import { site, waLink } from "@/lib/site";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28z" />
    </svg>
  );
}

const field =
  "w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-faint focus:border-celadon focus:outline-none";

export function ConsultWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!site.formspree) {
      const subject = `Consultation request${name.trim() ? ` from ${name.trim()}` : ""}`;
      const body = `Name: ${name}\nContact: ${contact}\n\n${message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.formspree, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          contact,
          message,
          page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Floating buttons */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open consultation form"
          className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[0.9rem] font-medium text-ink shadow-md transition-shadow hover:shadow-lg"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Consult form
        </button>

        <a
          href={waLink("Hello MedicInChina — I'd like a consultation.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-celadon text-white shadow-lg transition-colors hover:bg-celadon-deep"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </div>

      {/* Consultation form modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md rounded-lg bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="text-xl">Free consultation</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-faint hover:text-ink"
              >
                ✕
              </button>
            </div>

            {status === "sent" ? (
              <div className="mt-6 text-center">
                <p className="text-lg font-medium text-ink">
                  Thank you — your request has been sent.
                </p>
                <p className="mt-2 text-[0.95rem] text-muted">
                  We reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-6"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="mt-2 text-[0.9rem] text-muted">
                  Tell us your diagnosis or what you are looking for. We reply
                  within one business day.
                </p>
                <form onSubmit={submit} className="mt-5 grid gap-4" noValidate>
                  <label className="grid gap-1.5 text-[0.88rem] font-medium text-ink">
                    Name
                    <input
                      className={field}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[0.88rem] font-medium text-ink">
                    WhatsApp or email
                    <input
                      className={field}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="How we reach you"
                    />
                  </label>
                  <label className="grid gap-1.5 text-[0.88rem] font-medium text-ink">
                    What are you looking for?
                    <textarea
                      className={`${field} min-h-[7rem] resize-y`}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Diagnosis, treatment, or a question."
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary w-full"
                  >
                    {status === "sending"
                      ? "Sending…"
                      : "Send consultation request"}
                  </button>
                  {status === "error" && (
                    <p className="text-center text-[0.85rem] text-seal">
                      Something went wrong. Please try again, or chat on
                      WhatsApp below.
                    </p>
                  )}
                  <p className="text-center text-[0.8rem] text-faint">
                    or{" "}
                    <a
                      className="link"
                      href={waLink("Hello MedicInChina — I'd like a consultation.")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      chat on WhatsApp
                    </a>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
