"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useTheme } from "@/hooks/use-theme";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SpotlightLogoProps {
  /** Base image shown "in the dark" (lights off). Defaults to the avatar. */
  off?: string;
  /** Illuminated image revealed under the cursor spotlight (lights on). */
  on?: string;
  alt?: string;
  className?: string;
  /** Spotlight radius in px. */
  radius?: number;
}

/**
 * A logo/avatar lit by a spotlight that follows the cursor.
 * Move the cursor to sweep the light; click to lock it fully on/off.
 * With no props it lights the profile avatar (theme-aware).
 */
export function SpotlightLogo({
  off,
  on,
  alt,
  className,
  radius = 96,
}: SpotlightLogoProps) {
  const { theme, mounted } = useTheme();
  const isDark = !mounted || theme === "dark";

  const offSrc = off ?? (isDark ? profile.avatar.darkOff : profile.avatar.lightOff);
  const onSrc = on ?? (isDark ? profile.avatar.darkOn : profile.avatar.lightOn);
  const altText = alt ?? profile.name;

  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [locked, setLocked] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  const hovering = pos !== null;
  const showOn = locked || hovering;

  const maskImage = locked
    ? "none"
    : pos
      ? `radial-gradient(circle ${radius}px at ${pos.x}px ${pos.y}px, #000 0%, #000 35%, transparent 72%)`
      : "radial-gradient(circle at 50% 50%, transparent 0%)";

  return (
    <button
      ref={ref}
      type="button"
      aria-label="Toggle lights"
      aria-pressed={locked}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos(null)}
      onClick={() => setLocked((v) => !v)}
      onContextMenu={(e) => e.preventDefault()}
      className={cn(
        "group/spotlight relative block aspect-square w-full touch-manipulation overflow-hidden rounded-full",
        className
      )}
    >
      <Image
        src={offSrc}
        alt={altText}
        width={512}
        height={512}
        priority
        draggable={false}
        className="size-full object-cover select-none"
      />
      <Image
        src={onSrc}
        alt=""
        aria-hidden
        width={512}
        height={512}
        draggable={false}
        className={cn(
          "pointer-events-none absolute inset-0 size-full object-cover select-none transition-opacity duration-200",
          showOn ? "opacity-100" : "opacity-0"
        )}
        style={{
          maskImage,
          WebkitMaskImage: maskImage,
        }}
      />
    </button>
  );
}
