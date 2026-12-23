import { ConstellationField } from "../ui/ConstellationField";

const EDUCATION = {
  institution: "Sinhagad Academy of Engineering, Pune",
  degree: "Bachelor of Engineering (Computer Engineering)",
  duration: "Expected May 2028",
  detail: "Core CS: Object-Oriented Programming (OOP), DBMS, Computer Networks",
};

export function Education() {
  return (
    <section id="education" className="relative overflow-hidden container-px pb-24 sm:pb-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="card-border flex flex-col gap-2 rounded-lg p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow mb-1">Education</p>
            <p className="font-display text-base font-semibold text-[var(--color-text)]">
              {EDUCATION.degree}
            </p>
            <p className="text-sm text-[var(--color-muted)]">{EDUCATION.institution}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-xs text-[var(--color-muted-2)]">
              {EDUCATION.duration}
            </p>
            <p className="mt-1 max-w-xs text-xs text-[var(--color-muted)]">
              {EDUCATION.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
