import { useEffect, useState } from "react";
import { FileText, X } from "lucide-react";
import { experience } from "../../data/experience";
import { SHOWCASE_FILES } from "../../data/showcase";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ConstellationField } from "../ui/ConstellationField";

export function Experience() {
  const [activePdf, setActivePdf] = useState<{ title: string; url: string } | null>(null);
  const [pdfCheck, setPdfCheck] = useState<{ url: string; status: "ready" | "missing" } | null>(null);

  useEffect(() => {
    if (!activePdf) return;
    let cancelled = false;
    const url = activePdf.url;

    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (cancelled) return;
        const type = res.headers.get("content-type")?.toLowerCase() ?? "";
        const isPdf = res.ok && type.includes("pdf");
        setPdfCheck({ url, status: isPdf ? "ready" : "missing" });
      })
      .catch(() => {
        if (!cancelled) setPdfCheck({ url, status: "missing" });
      });

    return () => {
      cancelled = true;
    };
  }, [activePdf]);

  const pdfStatus = !activePdf
    ? "idle"
    : pdfCheck?.url === activePdf.url
      ? pdfCheck.status
      : "loading";

  return (
    <section
      id="experience"
      className="relative overflow-hidden container-px py-24 sm:py-32"
    >
      {/* Constellation particle background */}
      <ConstellationField />

      {/* Content layer above the canvas */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading eyebrow="// 03 — Experience" title="Experience" />

        <div className="flex flex-col gap-16">
          {experience.map((item) => (
            <Reveal key={item.id}>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[var(--color-text)]">
                        {item.role}
                      </h3>
                      <p className="text-[var(--color-primary)]">{item.company}</p>
                    </div>
                    <span className="font-mono text-xs text-[var(--color-muted-2)]">
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
                    {item.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {item.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-[var(--color-text)]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePdf({
                          title: "Internship Completion Certificate",
                          url: SHOWCASE_FILES.internshipCertificate,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                    >
                      <FileText size={14} />
                      View Completion Certificate
                    </button>
                  </div>
                </div>

                {item.platformOverview && (
                  <div className="card-border rounded-lg p-8">
                    <p className="eyebrow mb-6">Platform Overview</p>
                    <div className="flex flex-col">
                      {item.platformOverview.map((stage, i) => (
                        <div key={stage.label} className="relative pl-8 pb-6 last:pb-0">
                          {i < item.platformOverview!.length - 1 && (
                            <span
                              aria-hidden
                              className="absolute left-[7px] top-4 h-full w-px bg-[var(--color-border)]"
                            />
                          )}
                          <span
                            aria-hidden
                            className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-secondary)] bg-[var(--color-bg)]"
                          />
                          <p className="font-display text-sm font-medium text-[var(--color-text)]">
                            {stage.label}
                          </p>
                          {stage.detail && (
                            <p className="font-mono text-xs text-[var(--color-muted)]">
                              {stage.detail}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activePdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActivePdf(null)}
        >
          <div
            className="card-border relative flex w-full max-w-4xl flex-col rounded-lg bg-[var(--color-bg)] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">{activePdf.title}</p>
                <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
                  Aether Shield Technologies B.V
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {pdfStatus === "ready" && (
                  <a
                    href={activePdf.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                  >
                    Open PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActivePdf(null)}
                  aria-label="Close document"
                  className="rounded-md p-1.5 text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {pdfStatus === "loading" && (
              <div className="flex h-[50vh] w-full items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-muted)]">
                Loading document...
              </div>
            )}

            {pdfStatus === "missing" && (
              <div className="flex h-[50vh] w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center">
                <FileText size={28} className="text-[var(--color-muted-2)]" />
                <p className="font-display text-sm font-medium text-[var(--color-text)]">
                  PDF file not found
                </p>
                <p className="max-w-md text-xs text-[var(--color-muted)]">
                  Place the file at{" "}
                  <code className="rounded bg-[var(--color-bg)] px-1.5 py-0.5 font-mono text-[var(--color-secondary)]">
                    public{activePdf.url}
                  </code>{" "}
                  to display it here.
                </p>
              </div>
            )}

            {pdfStatus === "ready" && (
              <iframe
                src={activePdf.url}
                title={`Aether Shield Technologies - ${activePdf.title}`}
                className="h-[75vh] w-full rounded-md border border-[var(--color-border)] bg-white"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

