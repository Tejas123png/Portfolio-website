import { contributions } from "../../data/contributions";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { GithubIcon } from "../ui/BrandIcons";
import { ConstellationField } from "../ui/ConstellationField";

export function OpenSource() {
  return (
    <section id="open-source" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading eyebrow="// 06 — Open Source" title="Open Source" />

        <div className="flex flex-col gap-4">
          {contributions.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="card-border flex flex-col gap-3 rounded-lg p-5 transition-colors hover:border-[var(--color-primary)]/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <GithubIcon width={18} height={18} className="mt-0.5 shrink-0 text-[var(--color-muted)]" />
                  <div>
                    <p className="font-mono text-sm text-[var(--color-text)]">
                      {c.repository}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      {c.contribution}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-8 sm:pl-0">
                  <span className="font-mono text-[11px] text-[var(--color-muted-2)]">
                    {c.technology}
                  </span>
                  <span className="rounded border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--color-secondary)]">
                    {c.status}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
