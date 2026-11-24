import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";

export type SectionHeadingLevel = "h1" | "h2" | "h3";

export interface SectionHeadingProps
  extends HTMLAttributes<HTMLHeadingElement> {
  level?: SectionHeadingLevel;
  /** Optional eyebrow above the heading */
  eyebrow?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "on-dark";
  /** Override heading text style class (e.g. text-headline-hero) */
  sizeClass?: string;
  children: ReactNode;
}

const levelDefaults: Record<SectionHeadingLevel, string> = {
  h1: "text-headline-hero max-md:text-headline-hero-mobile",
  h2: "text-headline-xl max-md:text-headline-xl-mobile",
  h3: "text-headline-lg",
};

/**
 * Section heading with optional eyebrow + description.
 * Defaults match export H1/H2 tiers; pass sizeClass to override.
 */
export function SectionHeading({
  level = "h2",
  eyebrow,
  description,
  align = "left",
  tone = "default",
  sizeClass,
  className,
  children,
  ...rest
}: SectionHeadingProps) {
  const Tag = level as ElementType;
  const headingTone =
    tone === "on-dark" ? "text-white" : "text-text-primary-dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-space-sm",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow tone={tone === "on-dark" ? "on-dark" : "default"}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag
        className={cn(
          "font-headline",
          sizeClass ?? levelDefaults[level],
          headingTone,
        )}
        {...rest}
      >
        {children}
      </Tag>
      {description ? (
        <p
          className={cn(
            "font-body-md text-body-md max-w-2xl",
            tone === "on-dark"
              ? "text-slate-300"
              : "text-text-secondary-dark",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

SectionHeading.displayName = "SectionHeading";
