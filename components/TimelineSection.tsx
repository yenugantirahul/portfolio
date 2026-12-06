import { timeline } from "@/data/timeline";

export default function TimelineSection() {
  return (
    <section id="timeline" className="pt-16 pb-24" aria-label="Timeline">
      <div className="mb-16">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Timeline
        </span>
        <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-light tracking-[-0.03em] text-[var(--text-primary)]">
          My path
        </h2>
      </div>

      <ol className="flex flex-col border-l border-[var(--border-subtle)] pl-8 ml-4 list-none">
        {timeline.map((item, i) => (
          <li key={i} className="relative pb-12 last:pb-0">
            {/* Dot */}
            <div
              className={`absolute w-3 h-3 rounded-full border-2 ${
                item.current
                  ? "bg-[var(--accent)] border-[var(--accent)]"
                  : "bg-[var(--bg)] border-[var(--border)]"
              }`}
              style={{ left: "calc(-2rem - 2px)" }}
              aria-hidden="true"
            />
            <div className="font-mono text-[11px] text-[var(--mono-dim)] tracking-[0.05em] mb-2">
              {item.year}
            </div>
            <div className="text-[16px] font-medium text-[var(--text-primary)] tracking-[-0.01em] mb-1">
              {item.title}
            </div>
            <div className="text-[14px] text-[var(--text-secondary)]">
              {item.sub}
            </div>
            {item.current && (
              <span className="absolute -left-20 top-0 text-[10px] font-mono text-[var(--accent)] uppercase tracking-[0.1em] whitespace-nowrap">
                Current
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}