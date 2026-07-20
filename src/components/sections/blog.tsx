import { SectionPanel } from "@/components/common/section-panel";

export function Blog() {
  return (
    <SectionPanel
      title="audi et intueri"
      contentClassName="p-6"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <article className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-muted">
            <iframe
              src="https://www.youtube.com/embed/kGn6X7WvpR4?mute=1"
              title="t0bi & külbian - still alive"
              className="absolute inset-0 size-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold tracking-tight text-foreground font-mono">
              t0bi & külbian - still alive
            </h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line font-sans">
              live jam
              {"\n"}t0bi - Gitarre
              {"\n"}Külbian - Bass & Keys
            </p>
          </div>
        </article>

        <article className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-muted">
            <iframe
              src="https://www.youtube.com/embed/dD7gEtSYvPI?mute=1"
              title="Die Snerts feiern die Ankunft des großen Kürbis"
              className="absolute inset-0 size-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold tracking-tight text-foreground font-mono">
              Die Snerts feiern die Ankunft des großen Kürbis
            </h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line font-sans">
              aufgenommen am 31.10.2015 im geheimen Hauptquartier der Snerts
              {"\n"}
              {"\n"}Die Snerts sind:
              {"\n"}Der silberne Snert am Schlagwerk
              {"\n"}Der den Snert im Namen trägt am Bass
              {"\n"}Der bunte Snert an der Gitarre
            </p>
          </div>
        </article>
      </div>
    </SectionPanel>
  );
}
