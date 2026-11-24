import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  footerContent,
  siteConfig,
  type FooterColumn,
  type FooterVariant,
} from "@/lib/site";

export interface FooterProps {
  variant: FooterVariant;
  className?: string;
}

function BrandMark({ variant }: { variant: FooterVariant }) {
  if (variant === "b") {
    return (
      <div className="flex items-center gap-3">
        <span className="relative w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-1">
          <Image
            src="/images/focus-owl-tech-logo.jpg"
            alt="Focus Owl Tech"
            fill
            sizes="36px"
            className="object-contain"
          />
        </span>
        <span className="font-headline text-lg font-bold text-slate-900">
          Focus Owl Tech
        </span>
      </div>
    );
  }

  if (variant === "a-contact") {
    return (
      <div className="flex items-center gap-space-sm">
        <span className="flex items-center justify-center p-space-xs rounded-lg bg-surface-dark-elevated">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-primary-fixed-dim text-[26px]"
          >
            visibility
          </span>
        </span>
        <span className="font-headline-sm text-headline-sm font-bold text-surface-pure tracking-tight">
          Focus Owl Tech
        </span>
      </div>
    );
  }

  if (variant === "a-tech") {
    return (
      <div className="flex items-center gap-space-sm">
        <span className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-headline-sm"
          >
            visibility
          </span>
        </span>
        <span className="font-headline-sm text-headline-sm text-surface-pure font-bold tracking-tight">
          Focus Owl <span className="text-primary-fixed-dim">Tech</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-space-sm">
      <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-surface-dark-base text-primary-container">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-[18px]"
        >
          visibility
        </span>
      </span>
      <span className="font-headline-sm text-headline-sm text-text-primary-dark tracking-tight">
        Focus Owl <span className="text-primary">Tech</span>
      </span>
    </div>
  );
}

function Column({ column, variant }: { column: FooterColumn; variant: FooterVariant }) {
  const isB = variant === "b";
  const dark = variant === "a-tech" || variant === "a-contact";

  return (
    <div className={cn("flex flex-col", isB ? "gap-0" : "gap-space-sm")}>
      <h4
        className={cn(
          isB
            ? "text-xs font-bold uppercase text-slate-900 mb-4 tracking-wider font-headline"
            : cn(
                "font-label-eyebrow text-label-eyebrow uppercase tracking-wider",
                variant === "a-contact"
                  ? "text-primary-fixed-dim"
                  : dark
                    ? "text-surface-dim font-bold"
                    : "text-text-secondary-dark",
              ),
        )}
      >
        {column.title}
      </h4>
      <ul
        className={cn(
          "flex flex-col",
          isB
            ? "space-y-2.5 text-sm text-slate-700 font-medium leading-snug"
            : "gap-space-xs",
        )}
      >
        {column.links.map((link, i) => {
          const first = i === 0;
          return (
            <li
              key={`${column.title}-${link.label}`}
              className={cn(column.activeFirst && first && "flex items-center gap-2")}
            >
              <Link
                href={link.href}
                className={cn(
                  isB
                    ? "hover:text-blue-600 transition-colors flex items-center gap-1.5"
                    : cn(
                        "font-body-sm text-body-sm transition-colors",
                        dark
                          ? "text-outline-variant hover:text-surface-pure"
                          : "text-on-surface-variant hover:text-primary",
                      ),
                )}
              >
                {link.label}
                {column.activeFirst && first ? (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-primary/10 text-primary uppercase">
                    Active
                  </span>
                ) : null}
                {column.dotFirst && first ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer({ variant, className }: FooterProps) {
  const content = footerContent[variant];
  const isB = variant === "b";
  const classic = variant === "a-classic";
  const tech = variant === "a-tech";
  const contact = variant === "a-contact";
  const dark = tech || contact;

  return (
    <footer
      className={cn(
        "w-full",
        classic &&
          "bg-surface-pure border-t border-border-light pt-space-xl pb-space-lg",
        tech && "bg-surface-dark-base text-surface-canvas py-space-xl",
        contact &&
          "bg-surface-dark-base text-surface-bright pt-space-xl pb-space-lg",
        isB && "bg-white border-t border-slate-200",
        className,
      )}
    >
      <div
        className={cn(
          classic && "max-w-7xl mx-auto px-margin",
          tech && "max-w-7xl mx-auto px-6 lg:px-12",
          contact && "max-w-[1280px] mx-auto px-margin",
          /* Family B: match Home xl (1440) content edges on large desktop */
          isB &&
            "max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin pt-16 pb-12",
        )}
      >
        {/* a-tech: brand row above columns */}
        {tech ? (
          <div className="flex items-center justify-between gap-space-md pb-space-lg mb-space-lg border-b border-white/5">
            <BrandMark variant={variant} />
          </div>
        ) : null}

        <div
          className={cn(
            classic &&
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter mb-space-xl",
            tech && "grid grid-cols-2 md:grid-cols-4 gap-space-lg mb-space-xl",
            contact &&
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter pb-space-xl",
            isB && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12",
          )}
        >
          {tech ? (
            content.columns.map((col) => (
              <Column key={col.title} column={col} variant={variant} />
            ))
          ) : (
            <>
              <div
                className={cn(
                  classic && "lg:col-span-2 flex flex-col gap-space-md pr-space-lg",
                  contact && "lg:col-span-2 flex flex-col gap-space-md pr-space-lg",
                  isB && "lg:col-span-2 space-y-4",
                )}
              >
                <BrandMark variant={variant} />
                {content.blurb ? (
                  <p
                    className={cn(
                      isB
                        ? "text-sm text-slate-600 max-w-sm leading-relaxed"
                        : cn(
                            "font-body-sm text-body-sm max-w-sm",
                            classic && "text-text-secondary-dark",
                            contact && "text-outline-variant leading-relaxed",
                          ),
                    )}
                  >
                    {content.blurb}
                  </p>
                ) : null}
                {content.tagline ? (
                  <div className="flex items-center gap-2 pt-1">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    <p className="text-[11px] font-bold uppercase text-blue-700 tracking-widest font-headline">
                      {content.tagline}
                    </p>
                  </div>
                ) : null}
              </div>
              {content.columns.map((col) => (
                <Column key={col.title} column={col} variant={variant} />
              ))}
            </>
          )}
        </div>

        <div
          className={cn(
            classic &&
              "pt-space-md border-t border-border-light flex flex-col md:flex-row items-center justify-between gap-space-sm",
            tech &&
              "pt-space-lg border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-space-md",
            contact &&
              "pt-space-md border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-space-sm",
            isB &&
              "pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4",
          )}
        >
          <p
            className={cn(
              isB
                ? "text-xs font-semibold text-slate-600"
                : cn(
                    "font-label-sm text-label-sm",
                    classic && "text-on-surface-variant",
                    dark && "text-outline-variant",
                  ),
            )}
          >
            {siteConfig.copyright}
          </p>
          {tech ? (
            <p className="font-body-sm text-body-sm text-outline-variant">
              Global Command: US-East (N. Virginia)
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

Footer.displayName = "Footer";
