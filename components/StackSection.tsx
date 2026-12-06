"use client";

import { stackGroups } from "@/data/stack";

export default function StackSection() {
  return (
    <section id="stack" className="pt-16 pb-24" aria-label="Technology stack">
      <div className="mb-16">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Stack
        </span>
        <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-light tracking-[-0.03em] text-[var(--text-primary)]">
          Technologies I use
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
        {stackGroups.map((group) => (
          <div key={group.label}>
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] block mb-4">
              {group.label}
            </span>
            <ul className="space-y-2.5" role="list">
              {group.items.map((item) => (
                <li key={item} className="relative pl-5 text-[14px] text-[var(--text-secondary)] leading-loose before:content-[''] before:absolute before:left-0 before:top-[8px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:opacity-50">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}