"use client";

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[var(--bg)]/90 backdrop-blur-sm border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="max-w-[860px] mx-auto px-6 py-5 flex items-center justify-between">
        <a
          href="#"
          className="font-medium text-[var(--text-primary)] tracking-[-0.02em] hover:text-[var(--accent)] transition-colors duration-150"
          aria-label="Rahul Yenuganti — Home"
        >
          RY
        </a>
        <nav className="flex items-center gap-8" aria-label="Main navigation">
          <a
            href="#projects"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-150 font-medium"
          >
            Projects
          </a>
          <a
            href="#stack"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-150 font-medium"
          >
            Stack
          </a>
          <a
            href="#timeline"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-150 font-medium"
          >
            Timeline
          </a>
          <a
            href="#contributions"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-150 font-medium"
          >
            Open Source
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}