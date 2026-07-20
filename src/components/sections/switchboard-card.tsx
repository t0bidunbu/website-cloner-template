"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Letter definitions for a 5-row grid.
// 0 = off, 1 = medium, 2 = high
const LETTERS: Record<string, number[][]> = {
  N: [
    [2, 0, 0, 2],
    [2, 2, 0, 2],
    [2, 0, 2, 2],
    [2, 0, 0, 2],
    [2, 0, 0, 2],
  ],
  E: [
    [2, 2, 2],
    [2, 0, 0],
    [2, 2, 2],
    [2, 0, 0],
    [2, 2, 2],
  ],
  X: [
    [2, 0, 0, 2],
    [0, 2, 2, 0],
    [0, 2, 2, 0],
    [2, 0, 0, 2],
    [2, 0, 0, 2],
  ],
  T: [
    [2, 2, 2],
    [0, 2, 0],
    [0, 2, 0],
    [0, 2, 0],
    [0, 2, 0],
  ],
  R: [
    [2, 2, 2, 0],
    [2, 0, 0, 2],
    [2, 2, 2, 0],
    [2, 0, 2, 0],
    [2, 0, 0, 2],
  ],
  A: [
    [0, 2, 2, 0],
    [2, 0, 0, 2],
    [2, 2, 2, 2],
    [2, 0, 0, 2],
    [2, 0, 0, 2],
  ],
  C: [
    [2, 2, 2],
    [2, 0, 0],
    [2, 0, 0],
    [2, 0, 0],
    [2, 2, 2],
  ],
  V: [
    [2, 0, 0, 2],
    [2, 0, 0, 2],
    [0, 2, 2, 0],
    [0, 2, 2, 0],
    [0, 0, 2, 0],
  ],
  U: [
    [2, 0, 0, 2],
    [2, 0, 0, 2],
    [2, 0, 0, 2],
    [2, 0, 0, 2],
    [0, 2, 2, 0],
  ],
};

export interface SwitchboardCardProps {
  title: string;
  subtitle?: string;
  variant?: "default" | "next";
  gridPattern?: number[][] | number[];
  columns?: number;
  rows?: number;
  word?: string;
  pattern?: number[];
  randomLights?: boolean;
  href?: string;
  onButtonClick?: () => void;
  className?: string;
}

function getInitialLights(
  columns: number,
  rows: number,
  gridPattern?: number[][] | number[],
  word?: string,
  pattern?: number[]
): number[] {
  const totalLights = columns * rows;
  const initialLights = Array(totalLights).fill(0);

  if (gridPattern) {
    if (Array.isArray(gridPattern[0])) {
      const pattern2D = gridPattern as number[][];
      for (let r = 0; r < Math.min(rows, pattern2D.length); r++) {
        const rowData = pattern2D[r];
        for (let c = 0; c < Math.min(columns, rowData.length); c++) {
          initialLights[r * columns + c] = rowData[c];
        }
      }
    } else {
      const patternFlat = gridPattern as number[];
      for (let i = 0; i < Math.min(totalLights, patternFlat.length); i++) {
        initialLights[i] = patternFlat[i];
      }
    }
  } else if (word) {
    const upperWord = word.toUpperCase();
    let currentCol = 0;

    for (const char of upperWord) {
      const letterGrid = LETTERS[char];
      if (!letterGrid) continue;

      const letterWidth = letterGrid[0].length;
      if (currentCol + letterWidth > columns) break;

      for (let r = 0; r < Math.min(rows, letterGrid.length); r++) {
        for (let c = 0; c < letterWidth; c++) {
          initialLights[r * columns + (currentCol + c)] = letterGrid[r][c];
        }
      }
      currentCol += letterWidth + 1;
    }
  } else if (pattern) {
    pattern.forEach((idx) => {
      if (idx >= 0 && idx < totalLights) {
        initialLights[idx] = 2;
      }
    });
  }

  return initialLights;
}

export function SwitchboardCard({
  title,
  subtitle,
  variant = "default",
  gridPattern,
  columns = 18,
  rows = 5,
  word,
  pattern,
  randomLights = false,
  href,
  onButtonClick,
  className,
}: SwitchboardCardProps) {
  // Sync state with props changes using key state pattern
  const [prevProps, setPrevProps] = useState({
    gridPattern,
    columns,
    rows,
    word,
    pattern,
    randomLights,
  });
  const [lights, setLights] = useState<number[]>(() =>
    getInitialLights(columns, rows, gridPattern, word, pattern)
  );

  if (
    prevProps.gridPattern !== gridPattern ||
    prevProps.columns !== columns ||
    prevProps.rows !== rows ||
    prevProps.word !== word ||
    prevProps.pattern !== pattern ||
    prevProps.randomLights !== randomLights
  ) {
    setPrevProps({ gridPattern, columns, rows, word, pattern, randomLights });
    setLights(getInitialLights(columns, rows, gridPattern, word, pattern));
  }

  // Periodic random light animation if randomLights is enabled
  useEffect(() => {
    if (!randomLights) return;

    // Set initial random lights asynchronously after mount to prevent hydration mismatch
    const timer = setTimeout(() => {
      setLights((current) =>
        current.map(() => {
          const r = Math.random();
          if (r > 0.85) return 2;
          if (r > 0.7) return 1;
          return 0;
        })
      );
    }, 0);

    const interval = setInterval(() => {
      setLights((prev) =>
        prev.map((state) => {
          const r = Math.random();
          if (r > 0.9) return Math.floor(Math.random() * 3);
          return state;
        })
      );
    }, 400);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [randomLights]);

  const cardClasses = cn(
    "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-line p-5 transition-all duration-300",
    href || onButtonClick ? "cursor-pointer hover:border-foreground/30 active:scale-[0.99]" : "",
    variant === "next"
      ? "bg-linear-to-b from-[#0a0a0d] to-[#010103] shadow-lg shadow-black/20"
      : "bg-surface",
    className
  );

  const cardContent = (
    <>
      {/* Decorative Next.js gradient glow */}
      {variant === "next" && (
        <div className="pointer-events-none absolute -top-24 -left-24 size-48 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-300 group-hover:bg-blue-500/15" />
      )}

      {/* Grid of Lights */}
      <div
        className="grid gap-[3px] mb-6 select-none"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {lights.map((state, idx) => (
          <div
            key={idx}
            className={cn(
              "aspect-square rounded-[1px] transition-all duration-500",
              state === 2
                ? "bg-primary scale-[1.05] shadow-[0_0_8px_rgba(var(--foreground),0.5)] opacity-100"
                : state === 1
                  ? "bg-primary/45 opacity-60"
                  : "bg-line/20 opacity-20"
            )}
            style={
              state === 2
                ? {
                    boxShadow: "0 0 6px var(--primary)",
                  }
                : undefined
            }
          />
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-auto space-y-1">
        <h3 className="text-lg font-semibold tracking-tight text-foreground font-mono">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-muted-foreground font-sans">
            {subtitle}
          </p>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        onClick={onButtonClick}
        className={cardClasses}
        aria-label={title}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <div
      onClick={onButtonClick}
      className={cardClasses}
      role={onButtonClick ? "button" : undefined}
      tabIndex={onButtonClick ? 0 : undefined}
      onKeyDown={
        onButtonClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onButtonClick();
              }
            }
          : undefined
      }
      aria-label={title}
    >
      {cardContent}
    </div>
  );
}
