"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { origin, resolveTheme, type Point, type Theme } from "./transition";

type Motion = "checking" | "enabled" | "unsupported" | "reduced";
type ThemeState = {
  theme: Theme;
  motion: Motion;
  switchTheme: (point?: Point) => void;
};

const ThemeContext = createContext<ThemeState | null>(null);

function readTheme(): Theme {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    // A blocked preference store should never block a theme change.
  }
  return resolveTheme(saved, matchMedia("(prefers-color-scheme: dark)").matches);
}

function setRootTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [motion, setMotion] = useState<Motion>("checking");
  const requested = useRef<Theme>("light");
  const pending = useRef<ViewTransition | null>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      if (reduced.matches) pending.current?.skipTransition();
      setMotion(reduced.matches ? "reduced" :
        typeof document.startViewTransition === "function" ? "enabled" : "unsupported");
    };
    const sync = () => {
      const next = readTheme();
      requested.current = next;
      setTheme(next);
      setRootTheme(next);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === "theme" || event.key === null) sync();
    };
    sync();
    updateMotion();
    reduced.addEventListener("change", updateMotion);
    window.addEventListener("storage", onStorage);
    return () => {
      reduced.removeEventListener("change", updateMotion);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const switchTheme = (point?: Point) => {
    const next = requested.current === "dark" ? "light" : "dark";
    requested.current = next;
    pending.current?.skipTransition();
    const apply = () => {
      // An interrupted transition may still call its update callback.
      if (requested.current !== next) return;
      setRootTheme(next);
      flushSync(() => setTheme(next));
      try {
        localStorage.setItem("theme", next);
      } catch {
        // In-memory switching remains available.
      }
    };

    if (motion !== "enabled") {
      apply();
      return;
    }
    const { x, y, radius } = origin(point, innerWidth, innerHeight);
    const style = document.documentElement.style;
    style.setProperty("--x", x + "px");
    style.setProperty("--y", y + "px");
    style.setProperty("--r", radius + "px");
    try {
      const transition = document.startViewTransition(apply);
      pending.current = transition;
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        if (pending.current === transition) pending.current = null;
      });
    } catch {
      apply();
    }
  };
  return (
    <ThemeContext.Provider value={{ theme, switchTheme, motion }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeProvider is missing");
  return context;
}
