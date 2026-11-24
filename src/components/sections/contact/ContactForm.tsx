"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { contactBudgets, contactServices } from "@/lib/validators";
import { routes } from "@/lib/site";
import { ContactChannels } from "./ContactChannels";

type FormField =
  | "name"
  | "email"
  | "phone"
  | "company"
  | "service"
  | "budget"
  | "description";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  description: "",
} satisfies Record<FormField, string>;

/** Matches the Day2Do early-adopter form validation style. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact enquiry form — export `focus_owl_tech_contact_us/code.html` §2 left.
 *
 * Phase 5 (integrated): submits to `POST /api/contact` via `fetch`; states:
 * idle / submitting / success / error (`role="status"` / `role="alert"`).
 * Success is displayed only when the API confirms storage. No retry storms:
 * `submitting` state prevents accidental double submits.
 */
export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<"idle" | "success" | "error">("idle");
  const [apiMessage, setApiMessage] = useState("");

  const setField = (field: FormField) => {
    return (value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };
  };

  const validate = (): Partial<Record<FormField, string>> => {
    const next: Partial<Record<FormField, string>> = {};
    if (!form.name.trim()) next.name = "Full Name is required.";
    if (!form.email.trim()) next.email = "Business Email is required.";
    else if (!EMAIL_REGEX.test(form.email))
      next.email = "Enter a valid business email address.";
    if (!form.service) next.service = "Select the service you are interested in.";
    if (!form.description.trim())
      next.description = "Project Description is required.";
    return next;
  };

  const showError = (field: FormField) => {
    if (!errors[field]) return null;
    return (
      <p role="alert" className="font-body-sm text-body-sm text-error pt-1">
        {errors[field]}
      </p>
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    setApiStatus("idle");
    setApiMessage("");
    if (Object.keys(validation).length > 0) return;
    if (submitting) return; // prevent accidental repeated submissions
    setSubmitting(true);
    try {
      const response = await fetch(routes.apiContact, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          company: form.company || undefined,
          service: form.service || undefined,
          budget: form.budget || undefined,
          description: form.description,
          idempotencyKey: crypto.randomUUID(),
        }),
      });
      if (response.ok) {
        setApiStatus("success");
        setApiMessage("Thank you — your enquiry was received. Our team will review it and follow up.");
      } else {
        let message = "Your enquiry could not be submitted. Please try again.";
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
      setApiMessage("We could not connect to the enquiry service. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-form-section"
      className="w-full bg-surface-canvas pb-space-xl"
    >
      <div className="max-w-[1280px] mx-auto px-margin">
        <div className="grid grid-cols-12 gap-gutter items-start">
          {/* LEFT COLUMN: COMPREHENSIVE CONTACT FORM (7 cols) */}
          <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest p-8 md:p-10 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04),0_6px_12px_-2px_rgba(15,23,42,0.02)]">
            <div className="flex flex-col gap-space-xs mb-space-lg">
              <h2 className="font-headline-lg text-headline-lg text-text-primary-dark tracking-tight">
                Tell Us About Your Project
              </h2>
              <p className="font-body-md text-body-md text-text-secondary-dark">
                Fill in the technical specifics below to begin the engagement
                process.
              </p>
            </div>

            <form className="flex flex-col gap-6" id="enquiry-form" onSubmit={handleSubmit}>
              {/* Full Name & Business Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="fullName"
                  >
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="fullName"
                    placeholder="Jane Doe"
                    required
                    type="text"
                    autoComplete="name"
                    className="w-full h-11 px-4 rounded-lg bg-surface-container-lowest text-text-primary-dark placeholder:text-outline-variant font-body-md text-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all"
                    value={form.name}
                    onChange={(event) => setField("name")(event.target.value)}
                  />
                  {showError("name")}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="businessEmail"
                  >
                    Business Email <span className="text-error">*</span>
                  </label>
                  <input
                    id="businessEmail"
                    placeholder="jane@company.com"
                    required
                    type="email"
                    autoComplete="email"
                    className="w-full h-11 px-4 rounded-lg bg-surface-container-lowest text-text-primary-dark placeholder:text-outline-variant font-body-md text-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all"
                    value={form.email}
                    onChange={(event) => setField("email")(event.target.value)}
                  />
                  {showError("email")}
                </div>
              </div>

              {/* Phone & Company Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="phoneNumber"
                  >
                    Phone Number{" "}
                    <span className="font-body-sm text-body-sm text-outline font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="phoneNumber"
                    placeholder="+1 (555) 000-0000"
                    type="tel"
                    autoComplete="tel"
                    className="w-full h-11 px-4 rounded-lg bg-surface-container-lowest text-text-primary-dark placeholder:text-outline-variant font-body-md text-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all"
                    value={form.phone}
                    onChange={(event) => setField("phone")(event.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="companyName"
                  >
                    Company Name{" "}
                    <span className="font-body-sm text-body-sm text-outline font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="companyName"
                    placeholder="Acme Corp"
                    type="text"
                    autoComplete="organization"
                    className="w-full h-11 px-4 rounded-lg bg-surface-container-lowest text-text-primary-dark placeholder:text-outline-variant font-body-md text-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all"
                    value={form.company}
                    onChange={(event) => setField("company")(event.target.value)}
                  />
                </div>
              </div>

              {/* Service & Budget Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="serviceType"
                  >
                    Service Interested In <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="serviceType"
                      required
                      className="w-full h-11 px-4 pr-10 rounded-lg bg-surface-container-lowest text-text-primary-dark font-body-md text-body-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all cursor-pointer"
                      value={form.service}
                      onChange={(event) => setField("service")(event.target.value)}
                    >
                      <option value="" disabled>
                        Select capability category...
                      </option>
                      {contactServices.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="expand_more"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]"
                    />
                  </div>
                  {showError("service")}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-text-primary-dark font-semibold"
                    htmlFor="budgetRange"
                  >
                    Project Budget{" "}
                    <span className="font-body-sm text-body-sm text-outline font-normal">
                      (Optional)
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="budgetRange"
                      className="w-full h-11 px-4 pr-10 rounded-lg bg-surface-container-lowest text-text-primary-dark font-body-md text-body-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all cursor-pointer"
                      value={form.budget}
                      onChange={(event) => setField("budget")(event.target.value)}
                    >
                      <option value="">
                        Select planned investment scope...
                      </option>
                      {contactBudgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="expand_more"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]"
                    />
                  </div>
                </div>
              </div>

              {/* Project Description Textarea */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-text-primary-dark font-semibold"
                  htmlFor="projectDescription"
                >
                  Project Description <span className="text-error">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  placeholder="Tell us about your project requirements, goals, timelines, or technical challenges..."
                  required
                  rows={5}
                  autoComplete="off"
                  className="w-full p-4 rounded-lg bg-surface-container-lowest text-text-primary-dark placeholder:text-outline-variant font-body-md text-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-pure transition-all resize-y"
                  value={form.description}
                  onChange={(event) =>
                    setField("description")(event.target.value)
                  }
                />
                {showError("description")}
              </div>

              {/* Submit Action + Status + Privacy Assurance */}
              <div className="pt-2 flex flex-col gap-4">
                <p className="text-center font-body-sm text-body-sm text-text-secondary-dark pt-1">
                  Your enquiry will be reviewed by our team as they are received.
                </p>
                <button
                  id="submit-btn"
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-azure-hover to-primary-container text-on-primary font-label-md font-semibold px-8 py-3.5 rounded-lg shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:opacity-95 hover:shadow-[0_12px_24px_-4px_rgba(30,96,242,0.5)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 disabled:pointer-events-none"
                >
                  <span>Send Enquiry</span>
                  <Icon name="arrow_forward" className="text-[20px]" />
                </button>
                {apiStatus === "success" ? (
                  <div role="status" className="font-body-sm text-body-sm text-emerald-700 bg-emerald-50 p-4 rounded-lg">
                    {apiMessage}
                  </div>
                ) : null}
                {apiStatus === "error" ? (
                  <p role="alert" className="font-body-sm text-body-sm text-error bg-error-container p-4 rounded-lg">
                    {apiMessage}
                  </p>
                ) : null}
                <p className="font-body-sm text-body-sm text-outline leading-relaxed flex items-start gap-2 pt-1">
                  <Icon name="lock" className="text-primary text-[18px] shrink-0 mt-0.5" />
                  <span>
                    We respect your privacy. Your information is handled with
                    care and will not be used for unsolicited marketing.
                  </span>
                </p>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: CHANNELS & OPERATIONS (5 cols) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-space-lg">
            <ContactChannels />
          </div>
        </div>
      </div>
    </section>
  );
}

ContactForm.displayName = "ContactForm";
