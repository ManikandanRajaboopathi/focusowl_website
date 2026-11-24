import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { DesignFamily } from "@/components/ui/Button";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  family?: DesignFamily;
  /**
   * - default: max-w-7xl (1280px) — Family A / Services (export parity)
   * - wide: max-w-[1280px] — Family B default (same px as default; semantic)
   * - xl: max-w-[1440px] — desktop hero / dense showcase only (justified expansion)
   * - full: max-w-none — unconstrained
   */
  width?: "default" | "wide" | "xl" | "full";
  as?: ElementType;
  children: ReactNode;
}

const widthClasses: Record<string, string> = {
  default: "max-w-7xl",
  wide: "max-w-[1280px]",
  xl: "max-w-[1440px]",
  full: "max-w-none",
};

/**
 * Horizontal page container matching export padding.
 * Family A: always px-margin (2rem).
 * Family B / xl showcase: px-4 mobile → px-margin from md (export parity).
 */
export function Container({
  family = "a",
  width,
  as: Tag = "div",
  className,
  children,
  ...rest
}: ContainerProps) {
  const resolvedWidth =
    width ?? (family === "b" ? "wide" : "default");
  const responsivePad = family === "b" || resolvedWidth === "xl";

  return (
    <Tag
      className={cn(
        "w-full mx-auto",
        responsivePad ? "px-4 md:px-margin" : "px-margin",
        widthClasses[resolvedWidth],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Container.displayName = "Container";
