"use client";

import { useCallback, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "theme") cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function emit() {
  listeners.forEach((cb) => cb());
}

/**
 * Minimal theme hook (no next-themes dependency).
 * Reads/writes the `.dark` / `.light` class on <html> and persists to localStorage.
 * Uses useSyncExternalStore so SSR renders the default (dark) and the client
 * hydrates to the persisted value without a setState-in-effect.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem("theme", next);
    } catch {}
    const c = document.documentElement.classList;
    c.toggle("dark", next === "dark");
    c.toggle("light", next === "light");
    emit();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getSnapshot() === "dark" ? "light" : "dark");
  }, [setTheme]);

  // `mounted` mirrors the client-hydrated state; on the server it is false.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  return { theme, setTheme, toggleTheme, mounted };
}
