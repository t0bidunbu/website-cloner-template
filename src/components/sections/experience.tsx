import Image from "next/image";
import { ChevronsUpDown } from "lucide-react";

import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";
import { experiences } from "@/data/resume";

export function Experience() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Experience</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-line">
        {experiences.map((exp) => (
          <article key={exp.company} className="p-4">
            <div className="flex items-center gap-3">
              {exp.logo && (
                <Image
                  src={exp.logo}
                  alt={exp.company}
                  width={40}
                  height={40}
                  className="size-9 shrink-0 rounded-full border border-line object-contain"
                />
              )}
              <div className="flex-1">
                <h3 className="text-lg font-medium">{exp.company}</h3>
              </div>
              {exp.location && (
                <span className="flex items-center gap-1.5 font-mono text-sm text-muted-foreground">
                  {exp.location}
                  {exp.remote && " (Remote)"}
                  <span className="size-2 rounded-full bg-info" />
                </span>
              )}
            </div>

            {exp.positions.map((pos, i) => (
              <div key={i} className="mt-3 ml-4 border-l border-line pl-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-medium">{pos.title}</h4>
                    <p className="font-mono text-sm text-muted-foreground">
                      {pos.employmentType} · {pos.start} — {pos.end} ·{" "}
                      {pos.duration}
                    </p>
                  </div>
                  <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
                </div>

                {pos.description && (
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-muted-foreground marker:text-muted-foreground/50">
                    {pos.description.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                )}

                {pos.skills && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {pos.skills.map((s) => (
                      <li
                        key={s}
                        className="inline-flex h-6 items-center rounded-md border border-line px-2 font-mono text-xs text-muted-foreground"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>
        ))}
      </div>
    </Panel>
  );
}
