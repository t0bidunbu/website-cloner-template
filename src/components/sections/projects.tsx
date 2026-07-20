import Image from "next/image";
import { ChevronsUpDown, Link2 } from "lucide-react";

import { SectionPanel } from "@/components/common/section-panel";
import { projects } from "@/data/lists";

export function Projects() {
  return (
    <SectionPanel
      title="my projects"
      contentClassName="py-0"
    >
      <ul className="divide-y divide-line">
        {projects.map((p) => (
          <li key={p.title} className="flex items-center gap-4 p-4">
            {p.logo && (
              <Image
                src={p.logo}
                alt={p.title}
                width={40}
                height={40}
                className="size-9 shrink-0 rounded-lg border border-line object-contain p-1"
              />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-medium">{p.title}</h3>
              {p.period && (
                <p className="font-mono text-sm text-muted-foreground">
                  {p.period}
                </p>
              )}
            </div>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${p.title}`}
                className="text-muted-foreground hover:text-foreground"
              >
                <Link2 className="size-4" />
              </a>
            )}
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
          </li>
        ))}
      </ul>
    </SectionPanel>
  );
}
