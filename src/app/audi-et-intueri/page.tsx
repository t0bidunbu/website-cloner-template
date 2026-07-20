import { PageContainer, PageContainerInner } from "@/components/common/panel";
import { Blog } from "@/components/sections/blog";

export const metadata = { title: "audi et intueri" };

export default function AudiEtIntueriPage() {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <Blog />
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
