import { projects } from "@/data/projects";
import ProjectEntry from "./ProjectEntry";

export default function ProjectsSection() {
  return (
    <section id="projects" className="pt-16 pb-8" aria-label="Projects">
      <div className="mb-16">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)]">
          Projects
        </span>
        <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-light tracking-[-0.03em] text-[var(--text-primary)]">
          Systems I&apos;ve built
        </h2>
      </div>

      <div className="space-y-0">
        {projects.map((project) => (
          <ProjectEntry key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}