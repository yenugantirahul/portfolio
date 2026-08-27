import { siteConfig } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="pt-12 pb-16">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="text-base font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            {siteConfig.name}
          </div>
          <div className="text-sm text-[var(--text-secondary)] mt-1 max-w-[42ch] leading-[1.5]">
            {siteConfig.role}
          </div>
        </div>
        <nav className="flex gap-4 items-center shrink-0" aria-label="External links">
          <ThemeToggle />
          <a
            id="github-link"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--text-secondary)] tracking-[0.03em] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            GitHub ↗
          </a>
          <a
            id="resume-link"
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--accent)] border border-[var(--accent-border)] px-2.5 py-[5px] rounded-[3px] tracking-[0.03em] transition-all duration-150 hover:bg-[var(--accent-dim)]"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
