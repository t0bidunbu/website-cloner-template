"use client";

import { useEffect, useId, useRef } from "react";
import {
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Isometric "t0bi" wireframe blueprint graphic for the hero (FIG_001).
 * A 2:1 isometric floor: an extruded block "t0bi" with a hatch-filled top face
 * and a stroked outline. The outline is traced twice via <use> — a dim
 * baseline, plus a bright copy revealed through a spring-eased radial mask
 * that follows the cursor — the same spirit as the site's SpotlightLogo mark.
 * (A native SVG `stroke="url(#radialGradient)"` was tried first, matching the
 * SpotlightLogo mark exactly, but Chromium silently fails to paint an
 * alpha-fading gradient on a hairline stroke — a CSS mask is the reliable
 * equivalent for a 1px outline.)
 */
const ISO = "matrix(1, -0.5, 1, 0.5, 0, 0)";
const DEPTH = 34; // extrusion steps (block height in px, screen space)
const TEXT = "t0bi";
const VIEW_W = 556;
const VIEW_H = 354;
const ORIGIN_X = 278;
const ORIGIN_Y = 186;
const SPOTLIGHT_RADIUS_PX = 150;

const TEXT_PROPS = {
  x: 0,
  y: 0,
  textAnchor: "middle" as const,
  dominantBaseline: "middle" as const,
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
  fontSize: 132,
  fontWeight: 700,
  letterSpacing: "-6",
};

interface HeroGraphicProps {
  className?: string;
}

export function HeroGraphic({ className }: HeroGraphicProps) {
  const uid = useId();
  const patternId = `t0bi-face-pattern-${uid}`;
  const outlineId = `t0bi-outline-${uid}`;

  const ref = useRef<SVGSVGElement>(null);
  const maskRef = useRef<SVGUseElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { margin: "80px" });

  // Cursor position as a percentage of the graphic's own bounding box.
  const mouseXPercent = useMotionValue(50);
  const mouseYPercent = useMotionValue(50);
  const xPercent = useSpring(mouseXPercent, { stiffness: 300, damping: 30, mass: 0.1 });
  const yPercent = useSpring(mouseYPercent, { stiffness: 300, damping: 30, mass: 0.1 });
  const maskImage = useMotionTemplate`radial-gradient(circle ${SPOTLIGHT_RADIUS_PX}px at ${xPercent}% ${yPercent}%, #000 0%, #000 35%, transparent 72%)`;

  // Applied imperatively via the DOM — Motion writes unrecognized SVG style
  // keys like maskImage as raw attributes instead of CSSOM style properties.
  useMotionValueEvent(maskImage, "change", (latest) => {
    const el = maskRef.current;
    if (!el) return;
    el.style.maskImage = latest;
    el.style.webkitMaskImage = latest;
  });

  useEffect(() => {
    const el = maskRef.current;
    if (el) {
      el.style.maskImage = maskImage.get();
      el.style.webkitMaskImage = maskImage.get();
    }
  }, [maskImage]);

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.width === 0 || r.height === 0) return;
      mouseXPercent.set(((e.clientX - r.left) / r.width) * 100);
      mouseYPercent.set(((e.clientY - r.top) / r.height) * 100);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldReduceMotion, isInView, mouseXPercent, mouseYPercent]);

  return (
    <svg
      ref={ref}
      className={cn(
        "h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]",
        className
      )}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Dashed blueprint guide lines */}
      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        <path d="M-477.55 756.57L1254.51 -243.41" />
        <path d="M977.37 788.58L-754.67 -211.42" />
        <path d="M1143.65 692.58L-588.39 -307.42" />
      </g>

      <g transform={`translate(${ORIGIN_X} ${ORIGIN_Y})`}>
        {/* Extruded side/depth: stacked offset copies (screen-space downward) */}
        {Array.from({ length: DEPTH }).map((_, i) => (
          <g key={i} transform={`translate(0 ${DEPTH - i})`}>
            <g transform={ISO}>
              <text
                {...TEXT_PROPS}
                fill="var(--background)"
                stroke="var(--stroke)"
                strokeWidth="1"
              >
                {TEXT}
              </text>
            </g>
          </g>
        ))}

        {/* Top face: hatch fill */}
        <g transform={ISO}>
          <text {...TEXT_PROPS} fill="var(--background)">
            {TEXT}
          </text>
          <text {...TEXT_PROPS} fill={`url(#${patternId})`}>
            {TEXT}
          </text>
        </g>

        {/* Top face outline source — unstroked, traced via <use> below */}
        <g id={outlineId} transform={ISO}>
          <text {...TEXT_PROPS} fill="none" strokeWidth="1">
            {TEXT}
          </text>
        </g>
      </g>

      {/* Outline trace: dim baseline + bright cursor-tracking overlay,
          revealed through a spring-eased radial mask. */}
      <use href={`#${outlineId}`} x={ORIGIN_X} y={ORIGIN_Y} stroke="var(--stroke)" />
      <use
        ref={maskRef}
        href={`#${outlineId}`}
        x={ORIGIN_X}
        y={ORIGIN_Y}
        stroke="var(--foreground)"
      />
    </svg>
  );
}
