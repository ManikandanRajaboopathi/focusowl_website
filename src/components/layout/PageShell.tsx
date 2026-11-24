import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { headerMainPad, type FooterVariant, type HeaderVariant } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";

export interface PageShellProps {
  headerVariant: HeaderVariant;
  /** Defaults to the same value as headerVariant. */
  footerVariant?: FooterVariant;
  /** Main content class — top pad offsets the fixed header. */
  className?: string;
  children: ReactNode;
}

/**
 * Shared page frame: fixed Header + main + Footer.
 * Root layout stays free of chrome so each page can pick a design family.
 */
export function PageShell({
  headerVariant,
  footerVariant,
  className,
  children,
}: PageShellProps) {
  const footer = footerVariant ?? headerVariant;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:top-2 focus:left-2 focus:bg-primary-container focus:text-on-primary focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Header variant={headerVariant} />
      <main
        id="main"
        className={cn("flex-1", headerMainPad[headerVariant], className)}
      >
        {children}
      </main>
      <Footer variant={footer} />
    </>
  );
}

PageShell.displayName = "PageShell";
