import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * The centered "screen" column that holds all stacked panels + dividers.
 * Full-bleed below md, constrained to 960px (md:max-w-3xl @ 20px root) above.
 */
export function PageContainer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]",
        className
      )}
      {...props}
    />
  );
}

export function PageContainerInner({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto md:max-w-3xl", className)} {...props} />;
}

/**
 * A section "panel" with full-bleed top/bottom hairlines and vertical borders.
 */
export function Panel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="panel"
      className={cn(
        "screen-line-top screen-line-bottom border-x border-line",
        className
      )}
      {...props}
    />
  );
}

/** Panel header row (title + optional actions), with a line beneath it. */
export function PanelHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "screen-line-bottom flex items-center gap-3 px-4",
        className
      )}
      {...props}
    />
  );
}

/** Centered "All X →" footer link row beneath a section's content. */
export function PanelFooterLink({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("screen-line-top flex justify-center py-2", className)}
      {...props}
    />
  );
}

/** Large section title, e.g. "Components" with an optional superscript count. */
export function PanelTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-heading text-3xl font-medium tracking-tight",
        className
      )}
      {...props}
    />
  );
}

/** Superscript count next to a PanelTitle, e.g. "(35)". */
export function PanelTitleCount({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "relative top-[-0.75em] ml-1 text-sm font-medium tracking-normal text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

/** Panel body/content region. */
export function PanelContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-4 py-3", className)} {...props} />;
}

/** Diagonal-hatch striped divider band between section groups. */
export function StripeDivider({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x border-line",
        className
      )}
      {...props}
    />
  );
}
