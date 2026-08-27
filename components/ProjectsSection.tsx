import { projects } from "@/data/projects";
import ProjectEntry from "./ProjectEntry";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 border-t border-[var(--border)]"
      aria-label="Projects"
    >
      <div className="mb-16">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Projects
        </span>
      </div>

      {projects.map((project) => (
        <ProjectEntry key={project.number} project={project} />
      ))}
    </section>
  );
}
