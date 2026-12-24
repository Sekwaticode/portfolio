"use client";

import { Moon, Sun } from "lucide-react";

/** Flips the data-theme attribute that layout.tsx restores before first paint. */
function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-foreground/30 transition-colors hover:border-accent hover:text-accent"
    >
      {/* CSS picks the icon, so the server never has to guess the theme. */}
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
    </button>
  );
}
