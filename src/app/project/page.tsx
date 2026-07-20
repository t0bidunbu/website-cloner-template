import {
  PageContainer,
  PageContainerInner,
} from "@/components/common/panel";
import { ComponentsSection } from "@/components/sections/components-section";
import { Gol3dSimulation } from "@/components/sections/gol3d-simulation";

export const metadata = { title: "my projects" };

export default function ProjectPage() {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <ComponentsSection />
          <Gol3dSimulation />
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
