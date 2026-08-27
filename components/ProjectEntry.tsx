import type { Project } from "@/data/projects";
import ArchDiagram from "./ArchDiagram";
import MetaTable from "./MetaTable";
import EngineeringNote from "./EngineeringNote";

interface ProjectEntryProps {
  project: Project;
}

export default function ProjectEntry({ project }: ProjectEntryProps) {
  return (
    <article
      id={`project-${project.number}`}
      className="py-16 border-t border-[var(--border)]"
    >
      {/* Number + category */}
      <div className="font-mono text-[11px] text-[var(--mono-dim)] tracking-[0.08em] mb-4">
        {project.number} /{" "}
        <span className="tracking-[0.1em] uppercase text-[var(--text-label)]">
          {project.category}
        </span>
      </div>

      <h2 className="text-[clamp(1.375rem,3vw,1.875rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mt-2">
        {project.title}
      </h2>

      <p className="mt-4 text-[15px] text-[var(--text-secondary)] leading-[1.7] max-w-[58ch]">
        {project.description}
      </p>

      {/* Two-column: architecture + metadata */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-start">
        {/* Left: Architecture + Topics */}
        <div>
          <ArchDiagram
            nodes={project.arch.nodes}
            branches={project.arch.branches}
            branchAfter={project.arch.branchAfter}
          />

          <div className="mt-8">
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] block mb-3">
              Topics
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {project.topics.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[12px] text-[var(--mono-dim)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Metadata + Engineering Note */}
        <div>
          <MetaTable rows={project.meta} />
          <EngineeringNote type={project.note.type} text={project.note.text} />
        </div>
      </div>

      {/* View source */}
      <a
        id={`project-${project.number}-link`}
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-8 font-mono text-[12px] text-[var(--accent)] tracking-[0.03em] transition-all duration-150 hover:gap-3"
      >
        View source →
      </a>
    </article>
  );
}
