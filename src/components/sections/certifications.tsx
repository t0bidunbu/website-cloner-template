import { ArrowUpRight, BadgeCheck } from "lucide-react";

import { SectionPanel } from "@/components/common/section-panel";
import { certifications, certificationsCount } from "@/data/lists";

export function Certifications() {
  return (
    <SectionPanel
      title="Certifications"
      count={certificationsCount}
      allHref="/certifications"
      allLabel="Show more"
      contentClassName="py-0"
    >
      <ul className="divide-y divide-line">
        {certifications.map((c) => (
          <li key={c.title}>
            <a
              href="#"
              className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/40"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted-foreground">
                <BadgeCheck className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium">{c.title}</h3>
                <p className="font-mono text-sm text-muted-foreground">
                  @{c.issuer} · {c.date}
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </SectionPanel>
  );
}
