"use client";

import { Icon } from "@/components/ui";

/**
 * High-contrast deep obsidian dark navy closing (export `focus_owl_tech_contact_us/code.html` §4).
 * CTA scrolls smoothly to the enquiry form below (`scrollToContactForm` in export).
 * Unverified export badges (SOC2 Calibrated Confidentiality) are not carried over.
 */
export function ContactClosingCta() {
  const handleStart = () => {
    const formSection = document.getElementById("contact-form-section");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameInput = document.getElementById("fullName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 600);
      }
    }
  };

  return (
    <section className="w-full bg-surface-dark-base text-surface-pure py-space-xl relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 bg-[radial-gradient(#1e60f2_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"
      />
      <div className="max-w-[1280px] mx-auto px-margin relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <span className="font-label-eyebrow text-label-eyebrow text-primary-fixed-dim uppercase tracking-widest mb-3">
          ACCELERATE SYSTEM VELOCITY
        </span>
        <h2 className="font-headline-hero text-headline-hero text-surface-pure tracking-tight max-w-3xl mb-4">
          Your Next Big Idea Starts with a Conversation.
        </h2>
        <p className="font-body-lg text-body-lg text-outline-variant max-w-2xl mb-8 leading-relaxed">
          Let&apos;s explore how clean architecture, robust telemetry, and
          resilient micro-frameworks can advance your strategic enterprise
          initiatives.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-sm mb-10">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-surface-dark-elevated text-surface-pure shadow-sm">
            <Icon name="architecture" className="text-primary-fixed-dim text-[16px]" />
            <span className="font-label-sm text-label-sm font-medium">
              Architecture-First Discovery
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-surface-dark-elevated text-surface-pure shadow-sm">
            <Icon name="code" className="text-primary-fixed-dim text-[16px]" />
            <span className="font-label-sm text-label-sm font-medium">
              Zero-Bloat Engineering
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleStart}
          className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-azure-hover to-primary-container text-on-primary font-label-md font-semibold px-8 py-4 rounded-lg shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:shadow-[0_12px_28px_-4px_rgba(30,96,242,0.6)] hover:opacity-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Start a Conversation</span>
          <Icon name="arrow_upward" className="text-[20px]" />
        </button>
      </div>
    </section>
  );
}

ContactClosingCta.displayName = "ContactClosingCta";
