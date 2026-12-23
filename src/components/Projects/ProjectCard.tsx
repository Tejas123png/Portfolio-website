import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import { GithubIcon } from "../ui/BrandIcons";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <div className="card-border group flex flex-col overflow-hidden rounded-lg transition-colors hover:border-[var(--color-primary)]/50">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[var(--color-bg)] text-left"
        aria-label={`Open case study for ${project.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
          />
        ) : (
          <svg viewBox="0 0 240 150" className="h-full w-full opacity-70 transition-opacity group-hover:opacity-100">
            <rect x="20" y="20" width="60" height="30" rx="3" className="fill-none stroke-[var(--color-border)]" />
            <rect x="160" y="20" width="60" height="30" rx="3" className="fill-none stroke-[var(--color-border)]" />
            <rect x="90" y="90" width="60" height="30" rx="3" className="fill-none stroke-[var(--color-primary)]" />
            <line x1="50" y1="50" x2="120" y2="90" className="stroke-[var(--color-border)]" />
            <line x1="190" y1="50" x2="120" y2="90" className="stroke-[var(--color-border)]" />
          </svg>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
          {project.description}
        </p>

        <p className="mt-4 font-mono text-[11px] text-[var(--color-muted-2)]">
          {project.technologies.join(" • ")}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-sm font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)]"
          >
            Case study →
          </button>
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                <GithubIcon width={17} height={17} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
