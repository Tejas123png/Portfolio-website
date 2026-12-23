import { useState } from "react";
import { projects, type Project } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetail } from "./ProjectDetail";
import { ConstellationField } from "../ui/ConstellationField";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// 04 — Featured Work"
          title="Projects"
          description="A handful of systems and full-stack applications I've built end to end."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <ProjectCard project={project} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && <ProjectDetail project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
