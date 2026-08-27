export default function Identity() {
  return (
    <section
      id="identity"
      className="py-12 border-t border-[var(--border)]"
      aria-label="About"
    >
      <h1 className="text-[clamp(1.0625rem,2.5vw,1.25rem)] text-[var(--text-primary)] leading-[1.6] font-light max-w-[52ch] tracking-[-0.015em]">
        I build backend systems that handle complexity deliberately —
        distributed datastores, memory-augmented APIs, and reliable job
        pipelines.{" "}
        <span className="text-[var(--text-secondary)]">
          Most of my work is about understanding what happens when things fail.
        </span>
      </h1>
      <p className="mt-6 text-sm text-[var(--text-secondary)] max-w-[50ch] leading-[1.65]">
        Final year B.Tech student. Backend-heavy, full-stack capable.
        Comfortable with Go and TypeScript, interested in the space between
        system design and engineering practice.
      </p>
    </section>
  );
}
