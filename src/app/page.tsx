import {
  PageContainer,
  PageContainerInner,
  StripeDivider,
} from "@/components/common/panel";
import { Hero } from "@/components/sections/hero";
import { Overview } from "@/components/sections/overview";
import { SocialLinks } from "@/components/sections/social-links";
import { SwitchboardShowcase } from "@/components/sections/switchboard-showcase";
import { Greeting } from "@/components/sections/greeting";

export default function Home() {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <Hero />
          <StripeDivider />
          <Overview />
          <SocialLinks />
          <SwitchboardShowcase />
          <StripeDivider />
          <Greeting />
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
