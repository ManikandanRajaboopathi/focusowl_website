const DEFAULT_SITE_URL = "https://focusowl.tech";

function normalizeBaseUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim() || DEFAULT_SITE_URL;
  return value.replace(/\/+$/, "");
}

/** Production base URL. Driven by NEXT_PUBLIC_SITE_URL; defaults to focusowl.tech. */
export const SITE_URL = normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteConfig = {
  name: "Focus Owl Tech",
  tagline: "Precision Engineering for Next-Gen Enterprise Tech",
  url: SITE_URL,
  emails: {
    contact: "sales@focusowl.tech",
    partnerships: "partnerships@focusowl.tech",
    support: "support@focusowl.tech",
  },
  copyright: "© 2025 Focus Owl Tech Inc. All rights reserved.",
} as const;

/** App Router paths for the seven pages; API routes added in Phase 5. */
export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  products: "/products",
  day2do: "/products/day2do",
  technologies: "/technologies",
  contact: "/contact",
  apiContact: "/api/contact",
  apiDay2doEarlyAccess: "/api/day2do/early-access",
} as const;

export type RouteKey = keyof typeof routes;

/**
 * Header visual variants (HTML source of truth):
 * - a-classic: About, Services, Day2Do (h-16, underline nav)
 * - a-tech: Technologies (h-20, pill nav)
 * - a-contact: Contact (h-20, stacked logo)
 * - b: Home, Products (h-20, image logo)
 */
export type HeaderVariant = "a-classic" | "a-tech" | "a-contact" | "b";
export type FooterVariant = HeaderVariant;

export interface NavItem {
  label: string;
  href: string;
  /** Match nested paths (e.g. /products/day2do highlights Products). */
  matchPrefix?: boolean;
}

/** Primary nav — Day2Do is not a top-level item (via Products only). */
export const primaryNav: NavItem[] = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Services", href: routes.services },
  { label: "Products", href: routes.products, matchPrefix: true },
  { label: "Technologies", href: routes.technologies },
  { label: "Contact", href: routes.contact },
];

/** Header CTA per variant — both map to /contact. */
export const headerCtas: Record<
  HeaderVariant,
  { label: string; href: string }
> = {
  "a-classic": { label: "Request Demo", href: routes.contact },
  "a-tech": { label: "Discuss Project", href: routes.contact },
  "a-contact": { label: "Discuss Project", href: routes.contact },
  b: { label: "Request Demo", href: routes.contact },
};

/** Header height classes for main offset (fixed header). */
export const headerMainPad: Record<HeaderVariant, string> = {
  "a-classic": "pt-16",
  "a-tech": "pt-20",
  "a-contact": "pt-20",
  b: "pt-20",
};

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
  /** Product column only: show “Active” pill on first item. */
  activeFirst?: boolean;
  /** Family B: Day2Do-style blue dot on first item. */
  dotFirst?: boolean;
}

export interface FooterContent {
  /** Intro paragraph under brand (Technologies footer has none). */
  blurb?: string;
  /** Family B tagline row under blurb. */
  tagline?: string;
  columns: FooterColumn[];
}

/**
 * Footer content — only links that resolve to the seven routes.
 * Unroutable export items (Privacy, Careers, …) and SOC2/ISO/GDPR badges omitted.
 */
export const footerContent: Record<FooterVariant, FooterContent> = {
  "a-classic": {
    blurb:
      "Enterprise intelligence architectures and proactive workload governance calibrated for high-compliance operational ecosystems.",
    columns: [
      {
        title: "Products",
        activeFirst: true,
        links: [
          { label: "Day2Do Suite", href: routes.day2do },
          { label: "Focus Owl Ops", href: routes.products },
          { label: "Focus Owl Mesh", href: routes.products },
          { label: "Autonomous Guard", href: routes.products },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Mission-Critical Cloud", href: routes.services },
          { label: "FinTech & RegTech", href: routes.services },
          { label: "Executive Telemetry", href: routes.services },
          { label: "Zero-Trust Architecture", href: routes.services },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Focus Owl", href: routes.about },
          { label: "Innovation Lab", href: routes.technologies },
          { label: "Security & Trust", href: routes.about },
        ],
      },
    ],
  },
  "a-tech": {
    columns: [
      {
        title: "Platforms",
        links: [
          { label: "Enterprise Core", href: routes.products },
          { label: "Cloud Telemetry", href: routes.technologies },
          { label: "Autonomous Guard", href: routes.products },
          { label: "Neural Runtime", href: routes.technologies },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Financial Services", href: routes.services },
          { label: "Defense & Aerospace", href: routes.services },
          { label: "Critical Infrastructure", href: routes.services },
          { label: "Enterprise Logistics", href: routes.services },
        ],
      },
      {
        title: "Capabilities",
        links: [
          { label: "Full-Stack Architecture", href: routes.technologies },
          { label: "Specialized Engineering", href: routes.services },
          { label: "Advisory & Audit", href: routes.services },
          { label: "Day2Do Suite", href: routes.day2do },
        ],
      },
      {
        title: "Organization",
        links: [
          { label: "About Us", href: routes.about },
          { label: "Contact", href: routes.contact },
        ],
      },
    ],
  },
  "a-contact": {
    blurb:
      "Architecting high-assurance mission-critical enterprise systems, resilient micro-frameworks, and autonomous operational telemetry for global institutions.",
    columns: [
      {
        title: "Platforms",
        links: [
          { label: "Owl Core Engine", href: routes.products },
          { label: "Telemetry Mesh", href: routes.products },
          { label: "Edge Fabric", href: routes.products },
          { label: "Cloud Guardian", href: routes.products },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "FinTech Infrastructure", href: routes.services },
          { label: "Defense Systems", href: routes.services },
          { label: "Autonomous Operations", href: routes.services },
          { label: "Health Systems Grid", href: routes.services },
        ],
      },
      {
        title: "Capabilities",
        links: [
          { label: "Distributed Consensus", href: routes.technologies },
          { label: "High-Throughput IO", href: routes.technologies },
          { label: "Zero-Trust Protocols", href: routes.services },
          { label: "Observability Stacks", href: routes.services },
        ],
      },
      {
        title: "Organization",
        links: [
          { label: "Leadership & Board", href: routes.about },
          { label: "Day2Do Suite", href: routes.day2do },
          { label: "Contact", href: routes.contact },
        ],
      },
    ],
  },
  b: {
    blurb:
      "High-performance autonomic computing platforms and computational operational momentum for modern digital enterprises.",
    tagline: "FOCUS • INNOVATE • SOLVE",
    columns: [
      {
        title: "Products",
        dotFirst: true,
        links: [
          { label: "Day2Do Suite", href: routes.day2do },
          { label: "Focus Owl Ops", href: routes.products },
          { label: "Focus Owl Mesh", href: routes.products },
          { label: "Focus Owl Governance", href: routes.products },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Cloud Migration", href: routes.services },
          { label: "Compliance Auto", href: routes.services },
          { label: "DevOps Pipelines", href: routes.services },
          { label: "Operational AI", href: routes.services },
        ],
      },
      {
        title: "Innovation",
        links: [
          { label: "R&D Initiatives", href: routes.technologies },
          { label: "Autonomous Agents", href: routes.technologies },
          { label: "Architecture Roadmaps", href: routes.technologies },
          { label: "Open Standards", href: routes.technologies },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Owl Tech", href: routes.about },
          { label: "Day2Do Suite", href: routes.day2do },
          { label: "Contact", href: routes.contact },
        ],
      },
    ],
  },
};

/** Default footer for a family A page when not overridden. */
export function defaultFooterFor(header: HeaderVariant): FooterVariant {
  return header;
}
