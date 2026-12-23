import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import { GithubIcon } from "../ui/BrandIcons";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

const FIELDS: { key: keyof Project; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "architecture", label: "Architecture" },
  { key: "challenges", label: "Challenges" },
  { key: "lessons", label: "Lessons learned" },
];

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[var(--color-bg)]/90 px-4 py-10 backdrop-blur-sm sm:py-20"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="card-border w-full max-w-2xl rounded-lg p-8 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[var(--color-secondary)]">
              {project.status}
            </p>
            <h3
              id="project-detail-title"
              className="mt-1 font-display text-2xl font-semibold text-[var(--color-text)]"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-md p-1.5 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mt-3 font-mono text-[11px] text-[var(--color-muted-2)]">
          {project.technologies.join(" • ")}
        </p>

        {project.image && (
          <div className="mt-6 overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-bg)]">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="mt-8 flex flex-col gap-6">
          {FIELDS.map((field) => (
            <div key={field.key}>
              <p className="eyebrow mb-1.5">{field.label}</p>
              <p className="text-sm leading-relaxed text-[var(--color-text)]">
                {project[field.key] as string}
              </p>
            </div>
          ))}

          {project.features.length > 0 && (
            <div>
              <p className="eyebrow mb-2">Key features</p>
              <ul className="flex flex-col gap-1.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-[var(--color-text)]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-primary)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-9 flex gap-3 border-t border-[var(--color-border)] pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
            >
              <GithubIcon width={16} height={16} /> GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[#0a0e14] transition-colors hover:bg-[var(--color-primary-dim)] hover:text-white"
            >
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
