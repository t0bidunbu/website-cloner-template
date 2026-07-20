import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Panel,
  PanelFooterLink,
  PanelHeader,
  PanelTitle,
  PanelTitleCount,
} from "@/components/common/panel";
import { cn } from "@/lib/utils";

export function SectionPanel({
  title,
  count,
  allHref,
  allLabel,
  headerClassName,
  contentClassName,
  children,
}: {
  title: string;
  count?: number | string;
  allHref?: string;
  allLabel?: string;
  headerClassName?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Panel>
      <PanelHeader className={headerClassName}>
        <PanelTitle>
          {title}
          {count != null && <PanelTitleCount>({count})</PanelTitleCount>}
        </PanelTitle>
      </PanelHeader>

      <div className={cn("relative", contentClassName ?? "py-4")}>{children}</div>

      {allHref && (
        <PanelFooterLink>
          <Link
            href={allHref}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            {allLabel}
            <ArrowRight className="size-4" />
          </Link>
        </PanelFooterLink>
      )}
    </Panel>
  );
}
