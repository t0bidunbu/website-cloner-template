"use client";

import { BadgeCheck } from "lucide-react";

import { HeroGraphic } from "@/components/hero-graphic";
import { SpotlightLogo } from "@/components/spotlight-logo";
import { useTheme } from "@/hooks/use-theme";
import { profile } from "@/data/profile";

export function Hero() {
  const { theme, mounted } = useTheme();
  const isDark = !mounted || theme === "dark";

  return (
    <div className="screen-line-bottom grid grid-cols-[auto_1fr] grid-rows-[1fr_auto] overflow-y-clip border-x border-line">
      {/* Isometric blueprint graphic */}
      <figure className="relative col-span-2 p-2 sm:col-span-1 sm:col-start-2 sm:p-4">
        <HeroGraphic />

      </figure>

      {/* Avatar (left, spans both rows) */}
      <div className="flex flex-col border-r border-line sm:row-span-2 sm:row-start-1">
        <div className="screen-line-top mt-auto shrink-0 p-2 sm:p-4">
          <SpotlightLogo
            off={isDark ? profile.avatar.darkOff : profile.avatar.lightOff}
            on={isDark ? profile.avatar.darkOn : profile.avatar.lightOn}
            alt={profile.name}
            className="size-24 sm:size-36"
          />
        </div>
      </div>

      {/* Name block (right, row 2) */}
      <div className="flex flex-col justify-center px-4 pb-2 sm:pb-4">
        <div className="flex items-center gap-1.5">
          <h1 className="-translate-y-px text-[2rem]/none font-medium tracking-tight">
            {profile.name}
          </h1>
          <BadgeCheck
            className="size-6 text-info"
            aria-label="Verified"
          />
          {/*
          <button
            type="button"
            aria-label="Pronounce my name"
            className="flex touch-manipulation items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <Volume2 className="size-6" />
          </button>
          */}
        </div>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {profile.title}
        </p>
      </div>
    </div>
  );
}
