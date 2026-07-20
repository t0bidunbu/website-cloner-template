import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleCount,
} from "@/components/common/panel";

const STATS = [
  { label: "Unique visitors", value: "15,820" },
  { label: "Sessions", value: "18,688" },
  { label: "Views", value: "135,223" },
  { label: "Session duration", value: "6m 22s" },
];

// Two smoothed series: mostly-flat with a spike near the end (matches the target).
const SERIES_A =
  "M0 150 C 60 148, 90 140, 140 145 S 240 150, 300 138 S 420 150, 520 120 C 560 70, 590 55, 620 60 C 660 66, 700 130, 760 140 L 900 148";
const SERIES_B =
  "M0 156 C 60 154, 90 150, 140 152 S 240 156, 300 150 S 430 156, 540 140 C 590 96, 620 82, 650 88 C 690 96, 720 140, 780 148 L 900 154";

export function Insights() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>
          Insights
          <PanelTitleCount>(07.06 – 07.07)</PanelTitleCount>
        </PanelTitle>
      </PanelHeader>

      <div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`border-line p-4 ${
              i % 2 === 0 ? "border-r" : ""
            } ${i < 2 ? "border-b sm:border-b-0" : ""} sm:border-r sm:last:border-r-0`}
          >
            <div className="text-sm text-muted-foreground">{s.label}</div>
            <div className="mt-1 text-2xl font-medium tabular-nums">{s.value}</div>
          </div>
        ))}
      </div>

      <figure className="relative px-4 py-6">
        <svg
          viewBox="0 0 900 200"
          preserveAspectRatio="none"
          className="h-40 w-full overflow-visible"
          aria-hidden="true"
        >
          {[40, 90, 140].map((y) => (
            <line
              key={y}
              x1="0"
              x2="900"
              y1={y}
              y2={y}
              stroke="var(--line)"
              strokeDasharray="3 4"
              strokeWidth="1"
            />
          ))}
          <path
            d={SERIES_B}
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d={SERIES_A}
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="1.5"
          />
        </svg>
        <figcaption className="absolute right-4 bottom-2 font-mono text-sm text-muted-foreground">
          FIG_002
        </figcaption>
      </figure>
    </Panel>
  );
}
