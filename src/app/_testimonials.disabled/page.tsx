import { PageContainer, PageContainerInner } from "@/components/common/panel";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <Testimonials />
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
