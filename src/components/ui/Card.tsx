import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "light" | "dark";
export type CardElevation = "flat" | "hover";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  elevation?: CardElevation;
  padded?: boolean;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  light: cn(
    "bg-surface-pure border border-border-light",
    "shadow-card",
  ),
  dark: cn(
    "bg-surface-dark-elevated border border-border-dark",
  ),
};

const elevationClasses: Record<CardElevation, string> = {
  flat: "",
  hover: cn(
    "transition-all duration-200",
    "hover:-translate-y-0.5",
    "hover:border-[#CBD5E1] hover:shadow-card-hover",
    "dark:hover:border-white/15",
  ),
};

/**
 * Light tier / dark showcase card (DESIGN.md elevation + export markup).
 */
export function Card({
  variant = "light",
  elevation = "flat",
  padded = true,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg",
        variantClasses[variant],
        elevationClasses[elevation],
        padded && (variant === "dark" ? "p-8" : "p-space-lg"),
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.displayName = "Card";
