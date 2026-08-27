interface ArchNode {
  label: string;
  type?: "default" | "accent" | "db" | "queue" | "worker";
  annotation?: string;
}

interface ArchDiagramProps {
  nodes: ArchNode[];
  branches?: ArchNode[][];
  branchAfter?: number;
}

function NodeBox({ node }: { node: ArchNode }) {
  const base =
    "font-mono text-xs px-2.5 py-1 border rounded-[2px] whitespace-nowrap tracking-[0.01em] bg-[var(--surface)]";

  const variant =
    node.type === "accent"
      ? "border-[var(--accent-node)] text-[var(--accent)]"
      : node.type === "db" || node.type === "queue" || node.type === "worker"
      ? "border-dashed border-[var(--mono-border)] text-[var(--mono-color)]"
      : "border-[var(--border)] text-[var(--text-secondary)]";

  return (
    <div className="flex items-center gap-2">
      <div className={`${base} ${variant}`}>{node.label}</div>
      {node.annotation && (
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {node.annotation}
        </span>
      )}
    </div>
  );
}

export default function ArchDiagram({
  nodes,
  branches,
  branchAfter,
}: ArchDiagramProps) {
  return (
    <div className="flex flex-col items-start gap-0">
      <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] mb-3">
        Architecture
      </span>

      <div className="flex flex-col items-start">
        {nodes.map((node, i) => (
          <div key={i}>
            <NodeBox node={node} />

            {/* Branches after specified node */}
            {branches && branchAfter === i && (
              <div className="flex flex-col gap-2 pl-6 mt-2 border-l border-[var(--border)]">
                {branches.map((branch, bi) =>
                  branch.map((bnode, bni) => (
                    <div key={`${bi}-${bni}`} className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        ↘
                      </span>
                      <div
                        className={`font-mono text-xs px-2.5 py-1 border rounded-[2px] whitespace-nowrap tracking-[0.01em] bg-[var(--surface)] ${
                          bnode.type === "db" ||
                          bnode.type === "queue" ||
                          bnode.type === "worker"
                            ? "border-dashed border-[var(--mono-border)] text-[var(--mono-color)]"
                            : "border-[var(--border)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {bnode.label}
                      </div>
                      {bnode.annotation && (
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {bnode.annotation}
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Arrow between nodes */}
            {i < nodes.length - 1 && (
              <div className="pl-[18px] py-0.5">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">↓</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
