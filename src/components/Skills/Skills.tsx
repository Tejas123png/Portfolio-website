import { skillGroups } from "../../data/skills";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillCard } from "./SkillCard";
import { ConstellationField } from "../ui/ConstellationField";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// 02 — Toolset"
          title="Skills &amp; Tech Stack"
         
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 60}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
