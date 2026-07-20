"use client";

import { SwitchboardCard } from "./switchboard-card";

export function SwitchboardShowcase() {
  return (
    <section className="grid grid-cols-1 gap-4 p-4 border-x border-line sm:grid-cols-2 md:grid-cols-3 bg-background">
      <SwitchboardCard
        title="Next.js 16"
        subtitle="The power of full-stack to the frontend."
        variant="next"
        word="NEXT"
      />

      <SwitchboardCard
        title="React 19"
        subtitle="Latest features and improvements."
        randomLights
        columns={36}
        className="md:col-span-2"
      />
    </section>
  );
}
