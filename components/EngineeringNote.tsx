interface EngineeringNoteProps {
  type?: "ENGINEERING NOTE" | "DESIGN DECISION" | "TRADEOFF";
  text: string;
}

export default function EngineeringNote({
  type = "ENGINEERING NOTE",
  text,
}: EngineeringNoteProps) {
  return (
    <div className="mt-8 pl-4 pr-5 py-4 border-l-2 border-[var(--border)] bg-[var(--surface)]">
      <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-[var(--mono-dim)] mb-2">
        {type}
      </div>
      <div className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-[58ch]">
        {text}
      </div>
    </div>
  );
}
