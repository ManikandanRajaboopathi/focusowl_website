"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { routes } from "@/lib/site";

/**
 * Early Adopter section (export code.html §5).
 * Refinements (Phase 4.6 Day2Do visual review): simulated success removed —
 * registration is not yet available until the Phase 5 integration; the form
 * shows an honest "not available" notice, links to the canonical Contact route
 * for product inquiries (Contact destination deferred to Phase 4.7), and keeps
 * accessible email labeling/validation for future API integration.
 */
export function Day2DoEarlyAdopter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setEmail("");
    // Registration is not live until the Phase 5 API integration — never
    // simulate a successful registration (no state or storage substitute).
    setNotice("Early access registration is not yet available. Send a product inquiry below.");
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
          {/* Interactive Form (local — honest "not available" notice after valid email) */}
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
              className="h-11 px-space-md rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] whitespace-nowrap flex items-center justify-center gap-1.5"
            >
              <span>Join the Early Adopter List</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </button>
          </form>
          {notice ? (
            <div role="status" className="text-[12px] font-semibold text-amber-700 py-2 px-4 rounded-lg bg-amber-50 mb-space-xs">
              {notice}
            </div>
          ) : null}
          {error ? (
            <p role="alert" className="text-[12px] font-semibold text-error py-1">
              {error}
            </p>
          ) : null}
          <p className="font-label-sm text-label-sm text-text-secondary-dark mt-space-xs">
            Registration is not yet available —{" "}
            <Link href={routes.contact} className="underline underline-offset-2">
              send a product inquiry
            </Link>
            . Questions about Day2Do? Reach us anytime through Contact.
          </p>
        </div>
      </div>
    </section>
  );
}

Day2DoEarlyAdopter.displayName = "Day2DoEarlyAdopter";
