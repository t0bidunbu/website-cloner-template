import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";
import { sponsors } from "@/data/lists";

export function Sponsors() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Backed by the community</PanelTitle>
      </PanelHeader>

      <div className="px-4 py-3">
        <p className="text-balance text-muted-foreground">
          Grateful to the sponsors who make this work possible.
        </p>
      </div>

      <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
        {sponsors.map((s, i) => (
          <li
            key={s.name}
            className={`border-line ${i % 2 === 0 ? "sm:border-r" : ""} border-b`}
          >
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-28 flex-col items-center justify-center gap-1 px-4 text-center transition-colors hover:bg-muted/40"
            >
              <span className="text-xl font-semibold">{s.name}</span>
              {s.subtitle && (
                <span className="text-sm text-muted-foreground">
                  {s.subtitle}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
