"use client";

import { contributions } from "@/data/contributions";

interface ContributionCardProps {
  contribution: typeof contributions[0];
}

function ContributionCard({ contribution }: ContributionCardProps) {
  const typeColors = {
    "bug fix": "bg-red-500/15 border-red-500/30 text-red-400",
    feature: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
    docs: "bg-blue-500/15 border-blue-500/30 text-blue-400",
    refactor: "bg-amber-500/15 border-amber-500/30 text-amber-400",
    test: "bg-purple-500/15 border-purple-500/30 text-purple-400",
  };

  return (
    <article className="group p-6 bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl transition-all duration-200 hover:border-[var(--border)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
          <svg className="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-2">
            <a
              href={contribution.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] text-[var(--mono-color)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              {contribution.repo}
            </a>
            <span className={`font-mono text-[10px] px-2 py-0.5 rounded ${typeColors[contribution.type]}`}>
              {contribution.type}
            </span>
            <time className="text-[12px] text-[var(--text-muted)]" dateTime={contribution.mergedAt}>
              {contribution.mergedAt}
            </time>
          </div>
          <h3 className="text-[15px] font-medium text-[var(--text-primary)] leading-[1.4] mb-2 group-hover:text-[var(--accent)] transition-colors duration-150">
            <a href={contribution.prUrl} target="_blank" rel="noopener noreferrer">
              {contribution.prTitle}
            </a>
          </h3>
          <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">
            {contribution.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ContributionsSection() {
  return (
    <section id="contributions" className="pt-16 pb-24" aria-label="Open Source Contributions">
      <div className="mb-16">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Open Source
        </span>
        <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-light tracking-[-0.03em] text-[var(--text-primary)]">
          Merged contributions
        </h2>
        <p className="mt-4 text-[var(--text-secondary)] max-w-[58ch]">
          Pull requests merged into projects I use and trust. Each represents a real problem I encountered and fixed upstream.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contributions.map((contribution, index) => (
          <ContributionCard key={index} contribution={contribution} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href="https://github.com/yenugantirahul?tab=overview&from=2024-01-01"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-150"
        >
          View all activity on GitHub →
        </a>
      </div>
    </section>
  );
}