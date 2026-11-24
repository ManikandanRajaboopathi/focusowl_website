import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";

interface ChannelCard {
  icon: string;
  title: string;
  subtext: string;
  href?: string;
  email?: string;
}

/**
 * Channels card — export `focus_owl_tech_contact_us/code.html` §2 (right column).
 * Refinements (user visual approval — Phase 4.7): informational-only LinkedIn
 * card removed (no verified profile URL in source — no placeholder introduced);
 * remote-operations box neutralized ("Business Collaboration" — no regional hub
 * or SLA claims).
 * Canonical business emails come from `siteConfig.emails` (`src/lib/site.ts`).
 * Note for production (Phase 5): mailbox ownership and deliverability of these
 * addresses must be verified before publishing them.
 */
const channelCards: ChannelCard[] = [
  {
    icon: "mail",
    title: "Email Us",
    subtext: "Direct enquiries channel",
    href: `mailto:${siteConfig.emails.contact}`,
    email: siteConfig.emails.contact,
  },
  {
    icon: "handshake",
    title: "Business Enquiries",
    subtext: "Enterprise partnerships & advisory",
    href: `mailto:${siteConfig.emails.partnerships}`,
    email: siteConfig.emails.partnerships,
  },
  {
    icon: "support_agent",
    title: "General Support",
    subtext: "Client operational assistance",
    href: `mailto:${siteConfig.emails.support}`,
    email: siteConfig.emails.support,
  },
];

/** "Business Collaboration" info box (export §2 — refined, no hub/SLA claims). */
function RemoteOperationsBox() {
  return (
    <div className="p-6 rounded-xl bg-surface-container-low flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
          <Icon name="public" className="text-[18px]" />
        </div>
        <span className="font-headline-sm text-headline-sm text-text-primary-dark font-bold">
          Business Collaboration
        </span>
      </div>
      <p className="font-body-sm text-body-sm text-text-secondary-dark leading-relaxed">
        Global remote-first engineering framework — structured coordination
        across regions and time zones through our secure, reliable channels.
      </p>
    </div>
  );
}

export function ContactChannels() {
  return (
    <div className="flex flex-col gap-space-lg">
      {/* Channels Header */}
      <div className="flex flex-col gap-space-xs">
        <h3 className="font-headline-md text-headline-md text-text-primary-dark tracking-tight">
          Other Ways to Connect
        </h3>
        <p className="font-body-md text-body-md text-text-secondary-dark">
          Prefer direct communication or have a specific inquiry? Reach out
          across our dedicated corporate channels.
        </p>
      </div>

      {/* 3 Elegant Communication Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-space-md">
        {channelCards.map((card) => {
          const cardClasses =
            "flex items-start justify-between p-5 rounded-xl bg-surface-container-lowest hover:bg-surface-container-low shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-4px_rgba(15,23,42,0.08)] transition-all";
          const iconClasses =
            "w-11 h-11 rounded-lg bg-surface-container-low group-hover:bg-primary group-hover:text-on-primary text-primary flex items-center justify-center shrink-0 transition-colors";
          if (card.href) {
            return (
              <a
                key={card.title}
                className={cn(cardClasses, "group cursor-pointer")}
                href={card.href}
                target="_self"
              >
                <div className="flex items-start gap-4">
                  <div className={iconClasses}>
                    <Icon name={card.icon} className="text-[22px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-headline-sm text-text-primary-dark font-semibold">
                      {card.title}
                    </span>
                    <span className="font-body-sm text-body-sm text-text-secondary-dark mt-0.5">
                      {card.subtext}
                    </span>
                    <span className="font-label-sm text-label-sm text-primary font-medium mt-1">
                      {card.email}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-outline transition-colors pt-1">
                  <Icon
                    name="arrow_forward"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </a>
            );
          }
          return (
            <div key={card.title} className={cn(cardClasses, "cursor-default")}>
              <div className="flex items-start gap-4">
                <div className={iconClasses}>
                  <Icon name={card.icon} className="text-[22px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-text-primary-dark font-semibold">
                    {card.title}
                  </span>
                  <span className="font-body-sm text-body-sm text-text-secondary-dark mt-0.5">
                    {card.subtext}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <RemoteOperationsBox />
    </div>
  );
}

ContactChannels.displayName = "ContactChannels";
