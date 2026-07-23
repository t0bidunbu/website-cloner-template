import { PageContainer, PageContainerInner } from "@/components/common/panel";
import { Sponsors } from "@/components/sections/sponsors";

export const metadata = { title: "Eigene Projekte" };

export default function SponsorsPage() {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <Sponsors />
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
