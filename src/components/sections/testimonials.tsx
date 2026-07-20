import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Panel,
  PanelFooterLink,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";
import { XIcon } from "@/components/icons";
import { testimonials } from "@/data/lists";

export function Testimonials() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle className="flex items-center gap-2">
          Trusted by top builders on
          <XIcon className="size-6" />
        </PanelTitle>
      </PanelHeader>

      <div className="p-4">
        <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="break-inside-avoid rounded-xl border border-line bg-card/40 p-5"
            >
              <blockquote className="font-serif text-lg leading-snug text-balance">
                {t.quote}
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="size-9 rounded-full border border-line object-cover"
                />
                <div className="leading-tight">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <PanelFooterLink>
        <Link
          href="/testimonials"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
        >
          All builders
          <ArrowRight className="size-4" />
        </Link>
      </PanelFooterLink>
    </Panel>
  );
}
