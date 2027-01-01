"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState, Suspense } from "react";
import { apiBaseUrl } from "@/lib/site";
import { cn } from "@/lib/cn";

const serviceOptions = [
  { value: "general", label: "General enquiry" },
  { value: "career-planning", label: "Career planning consultation" },
  { value: "study-abroad", label: "Study abroad consultation" },
  { value: "ivy-league", label: "Ivy League admissions planning" },
  { value: "stream-selection-test", label: "Stream selection test" },
  { value: "study-abroad-readiness", label: "Study abroad readiness test" },
  { value: "adversity-quotient", label: "Adversity quotient test" },
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "general";
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name")),
      email: String(data.get("email")),
      phone: String(data.get("phone") || ""),
      service: String(data.get("service")),
      message: String(data.get("message")),
    };

    try {
      const res = await fetch(`${apiBaseUrl}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      setMessage("Thank you. We will contact you shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "We could not send your enquiry. Please call or email us directly, or try again later.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="form-label">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="form-input"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="form-input"
            placeholder="+91 …"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="form-input"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="service" className="form-label">
          I am interested in
        </label>
        <select
          id="service"
          name="service"
          defaultValue={initialService}
          className="form-input"
        >
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="form-input resize-y"
          placeholder="Tell us about the student’s class, goals, or questions…"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "w-full rounded-full bg-brand-blue px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-blue-dark disabled:opacity-60",
        )}
      >
        {status === "loading" ? "Sending…" : "Submit enquiry"}
      </button>
      {message && (
        <p
          className={cn(
            "text-sm",
            status === "ok" ? "text-brand-blue-dark" : "text-navy-900",
          )}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={<p className="text-sm text-stone-500">Loading form…</p>}>
      <ContactFormInner />
    </Suspense>
  );
}