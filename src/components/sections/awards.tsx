import { ChevronsUpDown, Paperclip, Trophy } from "lucide-react";

import { SectionPanel } from "@/components/common/section-panel";
import { awards, awardsCount } from "@/data/lists";

export function Awards() {
  return (
    <SectionPanel
      title="Awards"
      count={awardsCount}
      allHref="/awards"
      allLabel="Show more"
      contentClassName="py-0"
    >
      <ul className="divide-y divide-line">
        {awards.map((a) => (
          <li key={a.title} className="flex items-center gap-4 p-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted-foreground">
              <Trophy className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-medium">{a.title}</h3>
              <p className="font-mono text-sm text-muted-foreground">
                {a.prize} · {a.date}
                {a.by && ` · ${a.by}`}
              </p>
            </div>
            <Paperclip className="size-4 shrink-0 text-muted-foreground" />
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
          </li>
        ))}
      </ul>
    </SectionPanel>
  );
}
