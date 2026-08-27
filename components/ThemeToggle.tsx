"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="font-mono text-xs text-[var(--text-secondary)] tracking-[0.03em] transition-colors duration-150 hover:text-[var(--text-primary)] cursor-pointer bg-transparent border-none p-0"
    >
      {theme === "dark" ? "Light ☀" : "Dark ☽"}
    </button>
  );
}
