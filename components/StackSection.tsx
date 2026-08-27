import { stackGroups } from "@/data/stack";

export default function StackSection() {
  return (
    <section
      id="stack"
      className="py-24 border-t border-[var(--border)]"
      aria-label="Technology stack"
    >
      <div className="mb-8">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Stack
        </span>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Technologies I work with regularly or have built production-grade
          systems with.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 mt-8">
        {stackGroups.map((group) => (
          <div key={group.label}>
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] block mb-3">
              {group.label}
            </span>
            <div className="flex flex-col gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-[14px] text-[var(--text-secondary)] leading-loose"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
