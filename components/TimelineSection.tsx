import { timeline } from "@/data/timeline";

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      className="py-24 border-t border-[var(--border)]"
      aria-label="Timeline"
    >
      <div className="mb-8">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Timeline
        </span>
      </div>

      <ol className="flex flex-col border-l border-[var(--border)] pl-6 ml-3 list-none">
        {timeline.map((item, i) => (
          <li key={i} className="relative pb-10 last:pb-0">
            {/* Dot */}
            <div
              className={`absolute w-[7px] h-[7px] rounded-full border top-[18px] ${
                i === 0
                  ? "bg-[var(--accent)] border-[var(--accent)]"
                  : "bg-[var(--border)] border-[var(--border)]"
              }`}
              style={{ left: "calc(-1.5rem - 4px)" }}
            />
            <div className="font-mono text-[11px] text-[var(--mono-dim)] tracking-[0.05em] mb-2">
              {item.year}
            </div>
            <div className="text-[15px] font-medium text-[var(--text-primary)] tracking-[-0.01em] mb-1">
              {item.title}
            </div>
            <div className="text-[13px] text-[var(--text-secondary)]">
              {item.sub}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
