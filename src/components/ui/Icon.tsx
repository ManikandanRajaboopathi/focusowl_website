import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface IconProps extends HTMLAttributes<HTMLElement> {
  /** Material Symbols Outlined ligature name, e.g. "visibility", "arrow_forward" */
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  fill?: boolean;
  tone?: "inherit" | "primary" | "on-dark" | "muted";
}

const sizeClasses = {
  sm: "text-[16px]",
  md: "text-[20px]",
  lg: "text-[24px]",
  xl: "text-[32px]",
} as const;

const toneClasses = {
  inherit: "",
  primary: "text-primary",
  "on-dark": "text-white",
  muted: "text-outline",
} as const;

/**
 * Material Symbols Outlined icon (loaded once in root layout).
 * Preserves export class pattern: span.material-symbols-outlined
 */
export function Icon({
  name,
  size = "md",
  fill = false,
  tone = "inherit",
  className,
  ...rest
}: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "material-symbols-outlined select-none leading-none",
        sizeClasses[size],
        toneClasses[tone],
        fill && "[font-variation-settings:'FILL'_1]",
        className,
      )}
      {...rest}
    >
      {name}
    </span>
  );
}

Icon.displayName = "Icon";
