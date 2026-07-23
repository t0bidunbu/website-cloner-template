"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

import { GitHubIcon, SearchIcon } from "@/components/icons";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { githubRepo } from "@/data/profile";

const NAV = [
  { label: "about me", href: "/about-me" },
  { label: "my projects", href: "/project" },
  { label: "audi et intueri", href: "/audi-et-intueri" },
  { label: "eigene projekte", href: "/sponsors" },
];

export function SiteHeader() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Handle Cmd+K / Ctrl+K keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    window.open(`https://search.brave.com/search?q=${encodeURIComponent(searchQuery)}`, "_blank");
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-clip bg-background px-2">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-(--header-height) items-center gap-5 border-x border-line md:max-w-3xl">
        <div className="select-none pl-4">
          <Link
            href="/"
            aria-label="Home"
            className="font-mono text-2xl font-bold tracking-tight text-foreground"
          >
            t0bi
          </Link>
        </div>

        <div className="flex-1" />

        <nav className="flex items-center gap-4 text-base max-sm:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 pr-4">
          {/* Search / command trigger */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen(true)}
            className="flex h-8 items-center gap-2 rounded-lg border border-border bg-transparent px-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground max-sm:hidden dark:border-input dark:bg-input/30"
          >
            <SearchIcon className="size-4" />
            <span className="flex items-center gap-0.5">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>
          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen(true)}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:hidden"
          >
            <SearchIcon className="size-5" />
          </button>

          <span className="mx-1 h-6 w-px bg-border max-sm:hidden" />

          {/* GitHub stars */}
          <a
            href={githubRepo}
            target="_blank"
            rel="noreferrer noopener"
            className="flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <GitHubIcon className="size-5" />
            <span>1</span>
          </a>

          {/* Divider */}
          <span className="mx-1 h-6 w-px bg-border max-sm:hidden" />

          {/* Theme toggle */}
          <button
            type="button"
            aria-label="Toggle mode"
            onClick={toggleTheme}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {mounted && theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Brave Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[15vh] p-4 backdrop-blur-xs"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface p-4 shadow-2xl scale-100 transition-all duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <SearchIcon className="size-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Type to search on Brave..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 font-sans text-base text-foreground placeholder:text-muted-foreground focus:ring-0 focus:outline-hidden"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Search
              </button>
            </form>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted-foreground font-sans">
              <span>Press <kbd className="font-sans font-semibold">Enter</kbd> to search</span>
              <span><kbd className="font-sans font-semibold">ESC</kbd> to close</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "flex h-5 min-w-5 items-center justify-center rounded bg-muted px-1 font-sans text-xs text-muted-foreground",
        className
      )}
    >
      {children}
    </kbd>
  );
}
