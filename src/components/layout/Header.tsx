"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { headerCtas, primaryNav, type HeaderVariant } from "@/lib/site";
import { Icon } from "@/components/ui";
import { MobileMenu } from "./MobileMenu";

export interface HeaderProps {
  variant: HeaderVariant;
  className?: string;
}

function isActive(pathname: string, href: string, matchPrefix?: boolean): boolean {
  if (href === "/") return pathname === "/";
  if (matchPrefix) return pathname === href || pathname.startsWith(`${href}/`);
  return pathname === href;
}

function LogoA({
  variant,
  pathname,
}: {
  variant: Exclude<HeaderVariant, "b">;
  pathname: string;
}) {
  if (variant === "a-contact") {
    return (
      <Link
        href="/"
        className="flex items-center gap-space-sm group"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        <span className="flex items-center justify-center p-space-xs rounded-lg bg-surface-container-low">
          <Icon name="visibility" className="text-primary text-[28px]" />
        </span>
        <span className="flex flex-col">
          <span className="font-headline-sm text-headline-sm font-bold text-text-primary-dark tracking-tight leading-none">
            Focus Owl
          </span>
          <span className="font-label-eyebrow text-label-eyebrow text-primary uppercase tracking-widest leading-none mt-1">
            Tech Core
          </span>
        </span>
      </Link>
    );
  }

  if (variant === "a-tech") {
    return (
      <Link href="/" className="flex items-center gap-space-sm group">
        <span className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
          <Icon name="visibility" className="text-headline-sm" />
        </span>
        <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight font-bold">
          Focus Owl <span className="text-primary">Tech</span>
        </span>
      </Link>
    );
  }

  // a-classic
  return (
    <Link href="/" className="flex items-center gap-space-sm">
      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-surface-dark-base text-primary-container">
        <Icon name="visibility" className="text-[20px]" />
      </span>
      <span className="font-headline-sm text-headline-sm text-text-primary-dark tracking-tight">
        Focus Owl <span className="text-primary">Tech</span>
      </span>
    </Link>
  );
}

function LogoB({ pathname }: { pathname: string }) {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <span className="relative w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-1 shadow-sm overflow-hidden group-hover:border-blue-300 transition-colors">
        <Image
          src="/images/focus-owl-tech-logo.jpg"
          alt="Focus Owl Tech Logo"
          fill
          sizes="40px"
          className="object-contain"
          priority
        />
      </span>
      <span className="flex flex-col">
        <span className="font-headline text-lg font-bold tracking-tight text-slate-900">
          Focus Owl
        </span>
        <span className="font-headline text-[10px] uppercase font-bold text-blue-600 tracking-widest">
          FOCUS • INNOVATE • SOLVE
        </span>
      </span>
      {pathname === "/" ? <span className="sr-only">Home</span> : null}
    </Link>
  );
}

function NavA({
  variant,
  pathname,
}: {
  variant: Exclude<HeaderVariant, "b">;
  pathname: string;
}) {
  const classic = variant === "a-classic";
  const contact = variant === "a-contact";

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "hidden items-center",
        classic ? "lg:flex gap-gutter" : "xl:flex",
        !classic && (variant === "a-tech" ? "gap-1" : "gap-space-md"),
      )}
    >
      {primaryNav.map((item) => {
        const active = isActive(pathname, item.href, item.matchPrefix);
        if (classic) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "font-label-md text-label-md transition-colors py-space-sm",
                active
                  ? "text-primary font-semibold border-b-2 border-primary"
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              {item.label}
            </Link>
          );
        }
        if (contact) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "font-label-md text-label-md transition-colors py-1.5 px-2",
                active
                  ? "text-primary font-bold bg-surface-container-low rounded-lg"
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              {item.label}
            </Link>
          );
        }
        // a-tech pill nav
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "px-3 py-2 font-label-md text-label-md transition-colors rounded-lg",
              active
                ? "bg-primary-container text-on-primary-container font-semibold shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function NavB({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Primary" className="hidden xl:flex items-center gap-7">
      {primaryNav.map((item) => {
        const active = isActive(pathname, item.href, item.matchPrefix);
        return (
          <span key={item.href} className="flex items-center gap-1.5">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "text-sm font-medium transition-colors py-2",
                active
                  ? "text-blue-600 font-semibold"
                  : "text-slate-600 hover:text-slate-900",
              )}
            >
              {item.label}
            </Link>
            {item.label === "Products" ? (
              <span className="bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full text-[11px] font-semibold text-blue-700 uppercase tracking-wider">
                Day2Do
              </span>
            ) : null}
          </span>
        );
      })}
    </nav>
  );
}

export function Header({ variant, className }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const cta = headerCtas[variant];
  const isB = variant === "b";
  const classic = variant === "a-classic";
  const tech = variant === "a-tech";
  const contact = variant === "a-contact";

  const buttonShowClass = isB || tech || contact ? "xl:hidden" : "lg:hidden";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        classic &&
          "w-full bg-surface-pure/95 backdrop-blur-md border-b border-border-light",
        tech &&
          "bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]",
        contact &&
          "bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,23,42,0.04)]",
        isB &&
          "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)]",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between",
          classic && "h-16 max-w-7xl px-margin gap-gutter",
          tech && "h-20 max-w-7xl px-6 lg:px-12 gap-gutter",
          contact && "h-20 max-w-[1280px] px-margin gap-gutter",
          /* Family B: align with Home hero/Day2Do xl (1440) content edges on large desktop */
          isB && "h-20 max-w-[1280px] xl:max-w-[1440px] px-4 md:px-margin",
        )}
      >
        <div
          className={cn(
            "flex items-center min-w-0",
            classic && "gap-space-xl",
            tech && "gap-space-lg",
            contact && "gap-space-lg shrink-0",
            isB && "gap-8",
          )}
        >
          {isB ? <LogoB pathname={pathname} /> : <LogoA variant={variant} pathname={pathname} />}
          {!isB ? <NavA variant={variant} pathname={pathname} /> : <NavB pathname={pathname} />}
        </div>

        <div
          className={cn(
            "flex items-center shrink-0",
            classic && "gap-space-md",
            tech && "gap-space-sm",
            contact && "gap-space-md",
            isB && "gap-3 md:gap-4",
          )}
        >
          {/* Sign In omitted until auth exists */}
          <Link
            href={cta.href}
            className={cn(
              "items-center justify-center font-label-md text-label-md transition-all",
              classic &&
                "px-space-md py-space-xs rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)]",
              tech &&
                "px-space-md py-2.5 rounded-lg bg-primary-container text-on-primary shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:bg-brand-azure-hover hover:text-on-primary",
              contact &&
                "px-space-lg py-space-sm rounded-lg bg-gradient-to-br from-brand-azure-hover to-primary-container text-on-primary font-semibold shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:opacity-95",
              isB &&
                "text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl shadow-[0_4px_14px_rgba(30,96,242,0.35)] hover:shadow-[0_6px_20px_rgba(30,96,242,0.45)] hover:-translate-y-0.5",
              "hidden sm:inline-flex",
            )}
          >
            {cta.label}
          </Link>

          {/* Profile avatar omitted — export asset 403 */}
          <MobileMenu
            open={menuOpen}
            onOpen={() => setMenuOpen(true)}
            onClose={() => setMenuOpen(false)}
            variant={variant}
            buttonShowClass={buttonShowClass}
          />
        </div>
      </div>
    </header>
  );
}

Header.displayName = "Header";
