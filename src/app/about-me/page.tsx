import Image from "next/image";
import { SubPage } from "@/components/common/sub-page";

export const metadata = { title: "about me" };

export default function AboutMePage() {
  return (
    <SubPage
      title="about me"
      description="Who I am and where I come from."
    >
      <div className="border-x border-line px-6 py-12 font-mono text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-2xl flex-col gap-8">
          <p className="whitespace-pre-line text-left leading-relaxed">
            born 1976, digital native prototype{"\n"}
            educated as paramedic, it systemengineer and MCITP enterprise admin{"\n"}
            linux certified{"\n"}
            today: building my own open-source and web projects,{"\n"}
            advising a founding team of friends on it, ai and workflows (pro bono){"\n"}
            still alive{"\n"}
            sat - chit - ananda
          </p>
          <div className="overflow-hidden">
            <Image
              src="/images/about-me-transparent.v1.png"
              alt="Tobias Laudenklos"
              width={1200}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </SubPage>
  );
}
