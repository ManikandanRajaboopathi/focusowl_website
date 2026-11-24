import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  tone?: "default" | "primary" | "muted" | "on-dark";
  children: ReactNode;
}

const toneClasses = {
  default: "text-primary",
  primary: "text-primary-container",
  muted: "text-outline",
  "on-dark": "text-primary-fixed-dim",
} as const;

/**
 * Uppercase label-eyebrow (11px / 0.08em tracking / weight 700).
 */
export function Eyebrow({
  as: Tag = "span",
  tone = "default",
  className,
  children,
  ...rest
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "inline-block font-label-eyebrow text-label-eyebrow uppercase",
        toneClasses[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Eyebrow.displayName = "Eyebrow";
