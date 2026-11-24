"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { routes } from "@/lib/site";

/**
 * Early Adopter section (export code.html §5) — Phase 5 (integrated).
 *
 * Submits to `POST /api/day2do/early-access` via `fetch`; states:
 * submitting / success / error (`role="status"` / `role="alert"`).
 * Visual design and form fields preserved from the Phase 4.6 refinement.
 */
export function Day2DoEarlyAdopter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [apiStatus, setApiStatus] = useState<"idle" | "success" | "error">("idle");
  const [apiMessage, setApiMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setApiMessage("");
    setApiStatus("idle");
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    try {
      const response = await fetch(routes.apiDay2doEarlyAccess, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (response.ok) {
        setEmail("");
        setApiStatus("success");
        setApiMessage("Thanks — we'll share early access updates as they become available.");
      } else {
        let message = "Your request could not be submitted. Please try again.";
        try {
          const data = await response.json();
          if (typeof data?.error === "string" && data.error) {
            message = data.error;
          }
        } catch {
          // keep the generic message if the error payload is unparseable
        }
        setApiStatus("error");
        setApiMessage(message);
      }
    } catch {
      setApiStatus("error");
      setApiMessage("We could not connect to the service. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-margin py-space-xl mb-space-xl" id="early-adopter">
      <div className="relative rounded-2xl bg-surface-pure shadow-xl overflow-hidden p-space-xl md:p-16 text-center">
        {/* Ambient radial glow behind content */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-primary-fixed/20 via-surface-pure to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-primary font-label-sm font-semibold mb-space-sm">
            <Icon name="stars" className="text-[16px]" />
            Early Access Interest
          </div>
          <h2 className="font-headline-xl text-headline-xl text-text-primary-dark tracking-tight mb-space-sm">
            Ready to simplify your daily marketing execution?
          </h2>
          <p className="font-body-lg text-body-lg text-text-secondary-dark mb-space-lg leading-relaxed">
            Join forward-thinking enterprise teams exploring Day2Do. Experience the power of a connected workspace built for clarity, speed, and focus.
          </p>
          {/* Interactive Form (client — real API submission via POST /api/day2do/early-access) */}
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-space-xs mb-space-xs">
            <label htmlFor="userEmail" className="sr-only">Email address</label>
            <input
              id="userEmail"
              name="userEmail"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@company.com"
              required
              className="w-full h-11 px-4 rounded-lg bg-surface-canvas text-on-surface font-body-md text-body-md placeholder:text-outline shadow-inner focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="h-11 px-space-md rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] whitespace-nowrap flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:pointer-events-none"
            >
              <span>Join the Early Adopter List</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </button>
          </form>
          {apiStatus === "success" ? (
            <div role="status" className="text-[12px] font-semibold text-emerald-700 py-2 px-4 rounded-lg bg-emerald-50 mb-space-xs">
              {apiMessage}
            </div>
          ) : null}
          {apiStatus === "error" ? (
            <p role="alert" className="text-[12px] font-semibold text-error py-1">
              {apiMessage}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="text-[12px] font-semibold text-error py-1">
              {error}
            </p>
          ) : null}
          <p className="font-label-sm text-label-sm text-text-secondary-dark mt-space-xs">
            Questions about Day2Do? Reach us anytime through Contact.
          </p>
        </div>
      </div>
    </section>
  );
}

Day2DoEarlyAdopter.displayName = "Day2DoEarlyAdopter";
