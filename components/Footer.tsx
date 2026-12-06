import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-12" aria-label="Site footer">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-muted)] tracking-[-0.01em]">
          {siteConfig.name}
        </p>
        <nav className="flex gap-6 items-center" aria-label="Footer links">
          <a
            id="footer-github"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            id="footer-resume"
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            Resume
          </a>
          <a
            id="footer-email"
            href={`mailto:${siteConfig.email}`}
            className="font-mono text-[12px] text-[var(--text-muted)] tracking-[0.02em] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            {siteConfig.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}