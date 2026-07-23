import Link from "next/link";
import { GitHubIcon, XIcon } from "@/components/icons";

const ROWS: { label: string; values: { text: string; href?: string }[] }[] = [
  { label: "Crafted by", values: [{ text: "@t0bidunbu", href: "https://x.com/LaudeTobi" }] },
  {
    label: "Inspired by",
    values: [
      { text: "Tailwind CSS" },
      { text: "shadcn/ui" },
      { text: "Making Software" },
      { text: "Motion" },
      { text: "React" },
      { text: "Open Source Development" },
    ],
  },
  { label: "Deployed on", values: [{ text: "my linux server" }] },
  { label: "Analytics", values: [{ text: "OpenPanel" }, { text: "PostHog" }] },
  { label: "Source code", values: [{ text: "GitHub", href: "https://github.com/t0bidunbu" }] },
  { label: "License", values: [{ text: "not yet" }] },
];

export function SiteFooter() {
  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto md:max-w-3xl">
        <div className="screen-line-top border-x border-line">
          <dl className="grid grid-cols-[1fr_1.6fr] gap-x-6 gap-y-2.5 px-4 py-8 font-mono text-sm">
            {ROWS.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-right text-muted-foreground">{row.label}</dt>
                <dd className="flex flex-col gap-0.5">
                  {row.values.map((v) =>
                    v.href ? (
                      <a
                        key={v.text}
                        href={v.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="w-fit text-foreground underline-offset-4 hover:underline"
                      >
                        {v.text}
                      </a>
                    ) : (
                      <span key={v.text} className="text-foreground">
                        {v.text}
                      </span>
                    )
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {/* Legal row */}
          <div className="screen-line-top flex items-center justify-center py-3 font-mono text-sm">
            <Link
              href="/impressum"
              className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Impressum
            </Link>
          </div>

          {/* Social + DMCA row */}
          <div className="screen-line-top flex items-center justify-center gap-2 py-3">
            {[
              { Icon: XIcon, href: "https://x.com/LaudeTobi", label: "X" },
              { Icon: GitHubIcon, href: "https://github.com/t0bidunbu", label: "GitHub" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Icon className="size-5" />
              </a>
            ))}

          </div>

          {/* Giant outlined wordmark */}
          <div className="screen-line-top overflow-hidden px-4 py-4">
            <div
              className="text-center text-[13vw] leading-none font-semibold tracking-tight text-transparent select-none"
              style={{
                WebkitTextStroke:
                  "1px color-mix(in oklab, var(--foreground) 22%, transparent)",
              }}
              aria-hidden="true"
            >
              t0bi dunbu
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
