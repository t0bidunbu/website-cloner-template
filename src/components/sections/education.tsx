import { ChevronsUpDown, GraduationCap } from "lucide-react";

import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";
import { education } from "@/data/resume";

export function Education() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Education</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-line">
        {education.map((edu) => (
          <article key={edu.school} className="p-4">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted-foreground">
                <GraduationCap className="size-5" />
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-medium">{edu.school}</h3>
                <p className="font-mono text-sm text-muted-foreground">
                  {edu.start} — {edu.end}
                  {edu.degree && ` · ${edu.degree}`}
                  {edu.major && ` · ${edu.major}`}
                </p>
              </div>
              <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
            </div>

            {edu.tags && (
              <ul className="mt-3 ml-12 flex flex-wrap gap-1.5">
                {edu.tags.map((t) => (
                  <li
                    key={t}
                    className="inline-flex h-6 items-center rounded-md border border-line px-2 font-mono text-xs text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Panel>
  );
}
