import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  ContactHero,
  ContactForm,
  ContactProcess,
  ContactClosingCta,
} from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Focus Owl Tech — submit an engineering inquiry, view direct contact channels, and explore our transparency process.",
};

export default function ContactPage() {
  return (
    <PageShell headerVariant="a-contact">
      <ContactHero />
      <ContactForm />
      <ContactProcess />
      <ContactClosingCta />
    </PageShell>
  );
}
