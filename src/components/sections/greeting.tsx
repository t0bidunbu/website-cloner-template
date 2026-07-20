"use client";

import { useSyncExternalStore } from "react";

import { Panel } from "@/components/common/panel";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function Greeting() {
  // Render a stable value on the server, hydrate the real greeting on the client.
  const greeting = useSyncExternalStore(
    () => () => {},
    getGreeting,
    () => "Good morning"
  );

  return (
    <Panel>
      <h2 className="sr-only">About</h2>
      <div className="space-y-4 px-4 py-5">
        <p className="font-heading text-3xl font-medium tracking-tight">
          {greeting}
        </p>
        <div className="space-y-4 text-balance text-muted-foreground">
          <p>
            I am{" "}
            <span className="text-foreground">Tobias Laudenklos</span>, with{" "}
            <span className="text-foreground">25 years of experience</span> in
            various areas of IT.
          </p>
          <p>
            I work on the realization of diverse projects with{" "}
            <span className="text-foreground">precision</span> and{" "}
            <span className="text-foreground">passion</span>.
          </p>
          <p>
            Developer of the websites{" "}
            <a
              href="https://t0bi.net"
              target="_blank"
              rel="noreferrer noopener"
              className="text-link underline-offset-4 hover:underline"
            >
              t0bi.net
            </a>{" "}
            and{" "}
            <a
              href="https://yakreiter.net"
              target="_blank"
              rel="noreferrer noopener"
              className="text-link underline-offset-4 hover:underline"
            >
              yakreiter.net
            </a>
            , creator of Birgitt&apos;s Bakery{" "}
            <a
              href="https://bibabook.de"
              target="_blank"
              rel="noreferrer noopener"
              className="text-link underline-offset-4 hover:underline"
            >
              bibabook.de
            </a>{" "}
            and the game{" "}
            <a
              href="https://sdroid.de"
              target="_blank"
              rel="noreferrer noopener"
              className="text-link underline-offset-4 hover:underline"
            >
              sDROID.de
            </a>{" "}
            and the{" "}
            <a
              href="https://github.com/t0bidunbu/Yterminal"
              target="_blank"
              rel="noreferrer noopener"
              className="text-link underline-offset-4 hover:underline"
            >
              Yakreiter AI Terminal
            </a>.
          </p>
        </div>
      </div>
    </Panel>
  );
}
