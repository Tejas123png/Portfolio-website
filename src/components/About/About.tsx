import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ConstellationField } from "../ui/ConstellationField";

const FOCUS_AREAS = [
  "Backend architecture",
  "Databases",
  "APIs",
  "System design",
  "Distributed systems",
  "AI integration",
  "Cloud & DevOps",
];

const FLOW = ["Idea", "Research", "Architecture", "Implementation", "Testing", "Deployment"];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading eyebrow="// 01 — About" title="About Me" />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-[var(--color-text)]">
              I’m a Computer Engineering student and Full-Stack Developer with internship experience building a social media automation platform.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-text)]">
              As a <b>Full Stack Development Intern at Aether Shield Technologies</b>, I worked with Go, JavaScript/TypeScript, Python, React, Node.js, and PostgreSQL—focusing on backend reliability, security, and API design.
            </p>
            <p className="mt-5 leading-relaxed text-[var(--color-muted)]">
              I enjoy understanding how systems work internally rather than
              only learning how to use frameworks.
            </p>

            <p className="mt-8 font-mono text-xs uppercase tracking-wider text-[var(--color-secondary)]">
              Currently improving my understanding of
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-2">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 text-sm text-[var(--color-text)]"
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-primary)]" />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-border rounded-lg p-8">
              <p className="eyebrow mb-6">From idea to deployment</p>
              <ol className="relative flex flex-col gap-0">
                {FLOW.map((step, i) => (
                  <li key={step} className="relative pl-8 pb-8 last:pb-0">
                    {i < FLOW.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute left-[7px] top-4 h-full w-px bg-[var(--color-border)]"
                      />
                    )}
                    <span
                      aria-hidden
                      className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-bg)]"
                    />
                    <span className="font-mono text-xs text-[var(--color-muted-2)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display text-base font-medium text-[var(--color-text)]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
