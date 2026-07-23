import { SubPage } from "@/components/common/sub-page";

export const metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <SubPage title="Impressum" description="Angaben gemäß § 5 DDG.">
      <div className="border-x border-line px-6 py-12 font-mono text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-2xl flex-col gap-6">
          <div>
            <p className="font-medium text-foreground">Angaben gemäß § 5 DDG</p>
            <p className="whitespace-pre-line leading-relaxed">
              Tobias Laudenklos{"\n"}
              Am Feldrain 26{"\n"}
              69469 Weinheim an der Bergstraße{"\n"}
              Deutschland
            </p>
          </div>

          <div>
            <p className="font-medium text-foreground">Kontakt</p>
            <p className="leading-relaxed">
              E-Mail:{" "}
              <a
                href="mailto:info@t0bi.net"
                className="text-foreground underline-offset-4 hover:underline"
              >
                info@t0bi.net
              </a>
            </p>
          </div>

          <div>
            <p className="font-medium text-foreground">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </p>
            <p className="leading-relaxed">Tobias Laudenklos (Anschrift wie oben).</p>
          </div>
        </div>
      </div>
    </SubPage>
  );
}
