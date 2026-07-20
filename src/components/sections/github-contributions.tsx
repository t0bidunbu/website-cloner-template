import { Panel } from "@/components/common/panel";

const MONTHS = [
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
];

// Deterministic pseudo-levels (0–4) so SSR and client match without Math.random.
function level(week: number, day: number): number {
  const n = (week * 7 + day) * 2654435761;
  const v = ((n >>> 8) ^ (week * 31 + day * 7)) % 10;
  if (v < 3) return 0;
  if (v < 5) return 1;
  if (v < 7) return 2;
  if (v < 9) return 3;
  return 4;
}

const LEVEL_BG = [
  "bg-muted",
  "bg-foreground/20",
  "bg-foreground/40",
  "bg-foreground/70",
  "bg-foreground",
];

const WEEKS = 52;

export function GitHubContributions() {
  return (
    <Panel>
      <h2 className="sr-only">GitHub Contributions</h2>
      <div className="p-4">
        <div className="mb-1.5 grid grid-cols-12 font-mono text-xs text-muted-foreground">
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>

        <div className="flex gap-[3px] overflow-hidden">
          {Array.from({ length: WEEKS }).map((_, w) => (
            <div key={w} className="flex flex-1 flex-col gap-[3px]">
              {Array.from({ length: 7 }).map((_, d) => (
                <span
                  key={d}
                  className={`aspect-square w-full rounded-[2px] ${LEVEL_BG[level(w, d)]}`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-sm text-muted-foreground">
          <span>4,998 contributions in the past 365 days</span>
          <span className="flex items-center gap-1">
            Less
            {LEVEL_BG.map((bg, i) => (
              <span key={i} className={`size-2.5 rounded-[2px] ${bg}`} />
            ))}
            More
          </span>
        </div>
      </div>
    </Panel>
  );
}
