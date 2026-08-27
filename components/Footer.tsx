import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer
      className="border-t border-[var(--border)] mt-12 py-12"
      aria-label="Site footer"
    >
      <div className="flex items-center justify-between flex-wrap gap-4">
        <span className="text-sm text-[var(--text-muted)] tracking-[-0.01em]">
          {siteConfig.name}
        </span>
        <nav className="flex gap-6 items-center" aria-label="Footer links">
          <a
            id="footer-github"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--text-secondary)]"
          >
            GitHub
          </a>
          <a
            id="footer-resume"
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--text-secondary)]"
          >
            Resume
          </a>
          <a
            id="footer-email"
            href={`mailto:${siteConfig.email}`}
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--text-secondary)]"
          >
            {siteConfig.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
