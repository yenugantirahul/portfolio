"use client";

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
      className="group relative py-16 border-t border-[var(--border-subtle)] transition-colors duration-200 hover:border-[var(--border)]"
    >
      {/* Number + category */}
      <div className="font-mono text-[11px] text-[var(--mono-dim)] tracking-[0.08em] mb-3">
        {project.number} <span className="text-[var(--text-label)] tracking-[0.1em] uppercase ml-1">{project.category}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 items-start">
        {/* Left: Title, Description, Architecture, Topics */}
        <div>
          <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.02em] text-[var(--text-primary)] leading-[1.2]">
            {project.title}
          </h2>

          <p className="mt-4 text-[15px] text-[var(--text-secondary)] leading-[1.7] max-w-[58ch]">
            {project.description}
          </p>

          {/* Architecture Diagram */}
          <div className="mt-10">
            <ArchDiagram
              nodes={project.arch.nodes}
              branches={project.arch.branches}
              branchAfter={project.arch.branchAfter}
            />
          </div>

          {/* Topics */}
          <div className="mt-8">
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] block mb-3">
              Topics
            </span>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {project.topics.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-[12px] font-mono text-[var(--mono-color)] bg-[var(--surface)] border border-[var(--border-subtle)] rounded transition-all duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Metadata + Engineering Note + Link */}
        <div className="lg:sticky lg:top-28 space-y-8">
          <MetaTable rows={project.meta} />
          <EngineeringNote type={project.note.type} text={project.note.text} />

          <a
            id={`project-${project.number}-link`}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 w-full justify-center mt-4 px-4 py-3 text-sm font-mono text-[var(--accent)] border border-[var(--accent-border)] rounded transition-all duration-150 hover:bg-[var(--accent-dim)] hover:gap-3 focus-visible:outline-[2px] focus-visible:outline-offset-2"
          >
            View source <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}