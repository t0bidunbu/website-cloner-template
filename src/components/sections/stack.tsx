import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";
import { stackGroups } from "@/data/stack";

export function Stack() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Stack</PanelTitle>
      </PanelHeader>

      <div>
        {stackGroups.map((group) => (
          <div
            key={group.index}
            className="grid items-start gap-y-2 border-b border-line py-4 last:border-none sm:grid-cols-[240px_1fr]"
          >
            <div className="flex items-center gap-2 pl-4 text-sm">
              <span className="font-mono text-muted-foreground tabular-nums">
                {group.index}
              </span>
              <span className="font-medium">{group.label}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5 px-4">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex h-7 items-center rounded-md border border-line bg-secondary/40 px-2.5 font-mono text-sm text-foreground"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
