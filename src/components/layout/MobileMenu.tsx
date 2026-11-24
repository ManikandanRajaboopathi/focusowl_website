"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { headerCtas, primaryNav, type HeaderVariant } from "@/lib/site";
import { Icon } from "@/components/ui";

export interface MobileMenuProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  variant: HeaderVariant;
  /** Show hamburger below this breakpoint (desktop nav hides above it). */
  buttonShowClass: string;
}

function isActive(pathname: string, href: string, matchPrefix?: boolean): boolean {
  if (href === "/") return pathname === "/";
  if (matchPrefix) return pathname === href || pathname.startsWith(`${href}/`);
  return pathname === href;
}

export function MobileMenu({
  open,
  onOpen,
  onClose,
  variant,
  buttonShowClass,
}: MobileMenuProps) {
  const pathname = usePathname();
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const cta = headerCtas[variant];
  const isB = variant === "b";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // Close when the route changes (link activated inside the menu).
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pathname is the close trigger
  }, [pathname]);

  const panelBreakpoint = isB
    ? "xl:hidden"
    : variant === "a-classic"
      ? "lg:hidden"
      : "xl:hidden";

  return (
    <>
      <button
        type="button"
        className={cn(
          "inline-flex items-center justify-center w-10 h-10 rounded-lg",
          "text-on-surface hover:bg-surface-container-low transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          isB && "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
          buttonShowClass,
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={open ? onClose : onOpen}
      >
        <Icon name={open ? "close" : "menu"} className="text-[24px]" />
      </button>

      {open ? (
        <div className={cn("fixed inset-0 z-[60]", panelBreakpoint)}>
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className={cn(
              "absolute top-0 right-0 h-full w-[min(20rem,85vw)] shadow-2xl",
              "flex flex-col overflow-y-auto",
              isB
                ? "bg-white border-l border-slate-200"
                : "bg-surface-pure border-l border-border-light",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between px-4 border-b",
                isB ? "h-20 border-slate-200" : "h-16 border-border-light",
              )}
            >
              <span
                className={cn(
                  "font-headline-sm text-headline-sm font-bold tracking-tight",
                  isB ? "text-slate-900" : "text-text-primary-dark",
                )}
              >
                Menu
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className={cn(
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg",
                  "hover:bg-surface-container-low transition-colors",
                  isB && "hover:bg-slate-50",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                )}
              >
                <Icon name="close" className="text-[24px]" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href, item.matchPrefix);
                return (
                  <Link
                    key={`${item.href}-${item.label}`}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "px-3 py-3 rounded-lg font-label-md transition-colors",
                      isB
                        ? cn(
                            "text-sm font-medium",
                            active
                              ? "bg-blue-50 text-blue-700 font-semibold"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                          )
                        : active
                          ? "bg-primary-container text-on-primary-container font-semibold"
                          : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div
              className={cn(
                "mt-auto p-4 border-t",
                isB ? "border-slate-100" : "border-border-light",
              )}
            >
              <Link
                href={cta.href}
                onClick={onClose}
                className={cn(
                  "inline-flex w-full items-center justify-center rounded-lg font-label-md transition-all",
                  isB
                    ? "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 shadow-[0_4px_14px_rgba(30,96,242,0.35)]"
                    : "bg-primary-container hover:bg-brand-azure-hover text-on-primary px-space-md py-space-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
                )}
              >
                {cta.label}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
