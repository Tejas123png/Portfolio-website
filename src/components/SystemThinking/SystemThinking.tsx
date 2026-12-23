import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ThinkingPipeline } from "./ThinkingPipeline";
import { ConstellationField } from "../ui/ConstellationField";

export function SystemThinking() {
  return (
    <section id="system-thinking" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// 05 — Engineering"
          title="How I Think About Systems"
          description="Every project starts as a sequence of questions before it becomes code."
        />

        <Reveal>
          <ThinkingPipeline />
        </Reveal>
      </div>
    </section>
  );
}
