import { siteConfig } from "@/data/site";

export default function Identity() {
  return (
    <section id="identity" className="pt-32 pb-16" aria-label="About">
      <div className="max-w-[720px]">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-[-0.03em] text-[var(--text-primary)] leading-[1.15]">
          I build backend systems that handle complexity deliberately.
        </h1>
        <p className="mt-6 text-[clamp(1rem,2vw,1.125rem)] text-[var(--text-secondary)] leading-[1.7] max-w-[60ch]">
          Distributed datastores, memory-augmented APIs, and reliable job pipelines.
          Most of my work is about understanding what happens when things fail.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
          <span className="font-mono text-[var(--mono-color)]">
            {siteConfig.email}
          </span>
          <span aria-hidden="true">·</span>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors duration-150"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors duration-150"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}