"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui";

/**
 * Closing CTA banner.
 * Email form navigates to /contact (real form lives there) — no fake success message.
 * Unverified certification badge removed.
 */
export function HomeClosingCta() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    router.push("/contact");
  }

  return (
    <section className="w-full py-20 md:py-24 bg-surface-canvas relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin">
        <div className="relative rounded-3xl bg-[#090E1C] border border-slate-800 p-8 sm:p-12 md:p-16 overflow-hidden shadow-2xl">
          <div
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/25 rounded-full blur-[120px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3.5 py-1 rounded-full">
              <span
                className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"
                aria-hidden="true"
              />
              <span className="text-xs font-bold text-blue-300 uppercase tracking-wider font-headline">
                Enterprise Transformation
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                Tech Ecosystem?
              </span>
            </h2>
            <p className="text-base text-slate-300 max-w-xl mx-auto">
              Build with Focus Owl Tech and Day2Do. Elevate operational velocity
              with a unified enterprise platform.
            </p>

            <form
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-2"
              onSubmit={handleSubmit}
            >
              <label htmlFor="cta-work-email" className="sr-only">
                Corporate work email
              </label>
              <input
                id="cta-work-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your corporate work email"
                autoComplete="email"
                className="w-full h-12 px-4 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-400 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
              />
              <button
                type="submit"
                className="w-full sm:w-auto shrink-0 h-12 px-7 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-[0_4px_18px_rgba(30,96,242,0.4)] hover:shadow-[0_6px_24px_rgba(30,96,242,0.6)] transition-all hover:-translate-y-0.5"
              >
                Request VIP Demo
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <Icon name="check" className="text-sm text-blue-400" />
                30-Day Sandbox Access
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="check" className="text-sm text-blue-400" />
                Dedicated Solutions Architect
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="check" className="text-sm text-blue-400" />
                Enterprise Onboarding
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

HomeClosingCta.displayName = "HomeClosingCta";
