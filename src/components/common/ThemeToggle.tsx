"use client";

import { Moon, Sun } from "lucide-react";

/** The theme lives on <html data-theme>, so there is no React state to hydrate. */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return (
    <button type="button" onClick={toggle} className="grid size-11 place-items-center rounded hover:bg-mist" aria-label="Switch between light and dark theme">
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}
