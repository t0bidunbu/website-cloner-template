"use client";

import { useEffect, useState } from "react";
import { Clock, Code2, Mail, MapPin, Phone } from "lucide-react";

import { Panel } from "@/components/common/panel";
import { overviewLeft, overviewRight, profile } from "@/data/profile";

const TZ = profile.timezone;

function useLocalClock() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-US", {
        timeZone: TZ,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(now);

      // offset in hours between viewer and the profile's timezone
      const local = new Date(
        now.toLocaleString("en-US", { timeZone: TZ })
      ).getTime();
      const here = new Date(
        now.toLocaleString("en-US")
      ).getTime();
      const diff = Math.round((local - here) / 3_600_000);
      const rel =
        diff === 0
          ? "same time"
          : `${Math.abs(diff)}h ${diff > 0 ? "ahead" : "behind"}`;

      setLabel(`${time} // ${rel}`);
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return label;
}

function Row({
  icon,
  children,
  href,
  className = "",
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  href?: string;
  className?: string;
}) {
  const content = (
    <>
      <div className="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
        {icon}
      </div>
      <span className="truncate">{children}</span>
    </>
  );
  return (
    <div className={`flex items-center gap-4 font-mono text-sm ${className}`}>
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer noopener"
          className="flex items-center gap-4 hover:underline"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

export function Overview() {
  const clock = useLocalClock();

  return (
    <Panel className="screen-line-bottom-none">
      <h2 className="sr-only">Overview</h2>
      <div className="grid gap-x-4 gap-y-2.5 p-4 sm:grid-cols-2">
        <Row icon={<Code2 className="size-4" />} className="sm:col-span-2">
          {overviewLeft[0].label}
        </Row>

        <Row icon={<MapPin className="size-4" />}>{overviewLeft[1].label}</Row>
        <Row icon={<Clock className="size-4" />}>{clock || " "}</Row>

        <Row icon={<Phone className="size-4" />}>{overviewLeft[2].label}</Row>
        <Row icon={<Mail className="size-4" />}>{overviewRight[1].label}</Row>
      </div>
    </Panel>
  );
}
