import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Design family (approved plan C4–C6):
 * - Family A: About, Services, Technologies, Day2Do, Contact
 * - Family B: Home, Products
 */
export type DesignFamily = "a" | "b";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonTone = "light" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  family?: DesignFamily;
  tone?: ButtonTone;
  size?: ButtonSize;
  asChild?: never;
  children: ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-space-sm py-space-xs text-label-sm",
  md: "px-space-md py-space-xs text-label-md",
  lg: "px-6 py-3 text-label-md",
};

/**
 * Primary CTA per family (C6 — HTML source of truth):
 * - A: solid primary-container + inset highlight + azure hover shadow
 * - B: solid blue-600 + lift + blue glow
 */
function primaryClasses(family: DesignFamily): string {
  if (family === "b") {
    return cn(
      "bg-blue-600 hover:bg-blue-700 text-white font-semibold",
      "shadow-[0_4px_14px_rgba(30,96,242,0.35)]",
      "hover:shadow-[0_6px_20px_rgba(30,96,242,0.45)]",
      "hover:-translate-y-0.5",
    );
  }
  return cn(
    "bg-primary-container hover:bg-brand-azure-hover text-on-primary",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
    "hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)]",
  );
}

function secondaryClasses(family: DesignFamily, tone: ButtonTone): string {
  if (family === "b" || tone === "dark") {
    return cn(
      "bg-white/5 border border-white/12 text-white",
      "hover:bg-white/8 hover:border-white/20",
    );
  }
  return cn(
    "bg-surface-pure border border-border-light text-surface-dark-elevated",
    "hover:border-primary-container hover:text-primary-container",
  );
}

export function Button({
  variant = "primary",
  family = "a",
  tone = "light",
  size = "md",
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg",
    "font-label-md transition-all cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
    sizeClasses[size],
    variant === "primary" && primaryClasses(family),
    variant === "secondary" && secondaryClasses(family, tone),
    variant === "ghost" &&
      "bg-transparent border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low",
    className,
  );

  return (
    <button type={type} className={base} {...rest}>
      {children}
    </button>
  );
}

Button.displayName = "Button";
