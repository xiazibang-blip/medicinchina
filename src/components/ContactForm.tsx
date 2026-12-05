"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field =
  "w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-faint focus:border-celadon focus:outline-none";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const payload = { name, email, country, message };

    if (!site.formspree) {
      const subject = `Enquiry from ${name.trim() || "a patient"}`;
      const body = `Name: ${name}\nEmail: ${email}\nCountry: ${country}\n\n${message}`;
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
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-line bg-surface p-6 text-center">
        <p className="text-lg font-medium text-ink">
          Thank you — your enquiry has been sent.
        </p>
        <p className="mt-2 text-[0.95rem] text-muted">
          We reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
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
          Email
          <input
            className={field}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
      </div>
      <label className="grid gap-1.5 text-[0.88rem] font-medium text-ink">
        Country
        <input
          className={field}
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Where you are based"
        />
      </label>
      <label className="grid gap-1.5 text-[0.88rem] font-medium text-ink">
        What are you looking for?
        <textarea
          className={`${field} min-h-[8rem] resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Diagnosis, treatment you are considering, or a question."
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary w-fit"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="text-[0.85rem] text-seal">
          Something went wrong. Please try again, or message us on WhatsApp.
        </p>
      )}
      <p className="text-[0.85rem] leading-relaxed text-faint">
        Prefer chat? Message us on WhatsApp or{" "}
        <a className="link" href={`mailto:${site.email}`}>
          email directly
        </a>
        .
      </p>
    </form>
  );
}
