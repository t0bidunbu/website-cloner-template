import {
  Globe,
  Cloud,
  Radio,
  Users,
  BookOpen,
  Gamepad2,
  Atom,
  Palette,
  Cloudy,
  Brain,
  Circle,
  type LucideIcon,
} from "lucide-react";

import { SectionPanel } from "@/components/common/section-panel";
import { projects } from "@/data/lists";

const ICONS: Record<string, LucideIcon> = {
  "Yakreiter": Globe,
  "Nextcloud": Cloud,
  "Yakreiter Radio": Radio,
  "Open Source Social Network": Users,
  "bibabook": BookOpen,
  "sDROID": Gamepad2,
  "3D cell simulation": Atom,
  "black canvas": Palette,
  "icon cloud": Cloudy,
  "deep meditation": Brain,
};

export function ComponentsSection() {
  return (
    <SectionPanel
      title="my projects"
      contentClassName="py-0"
    >
      <ul className="grid grid-cols-1 border-line sm:grid-cols-3">
        {projects.map((p) => {
          const Icon = ICONS[p.title] ?? Circle;
          const isCentered = p.title === "deep meditation";
          
          return (
            <li
              key={p.title}
              className={
                isCentered
                  ? "border-b border-line sm:col-start-2 sm:border-x sm:border-line"
                  : "border-b border-line sm:[&:nth-child(3n)]:border-r-0 sm:border-r"
              }
            >
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-4 p-4 pr-2 transition-colors ease-out hover:bg-muted/50"
              >
                <div className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="line-clamp-1 leading-snug font-medium text-balance">
                  {p.title}
                </h3>
              </a>
            </li>
          );
        })}
      </ul>
    </SectionPanel>
  );
}
