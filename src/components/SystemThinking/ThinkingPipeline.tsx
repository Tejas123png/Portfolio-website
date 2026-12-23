const STAGES = [
  { label: "Problem", note: "What exactly are we solving?" },
  { label: "Requirements", note: "Who is this for, and what must it do?" },
  { label: "Constraints", note: "Latency? Cost? Scale? Reliability?" },
  { label: "Architecture", note: "What components are needed?" },
  { label: "Trade-offs", note: "What are we sacrificing?" },
  { label: "Implementation", note: "Build the smallest correct version first." },
  { label: "Testing", note: "Where does this break, and how do we know?" },
  { label: "Scaling", note: "What breaks when traffic increases?" },
];

export function ThinkingPipeline() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {STAGES.map((stage, i) => (
        <div
          key={stage.label}
          className="card-border rounded-lg p-4 transition-colors hover:border-[var(--color-primary)]/50"
        >
          <p className="font-mono text-[10px] text-[var(--color-muted-2)]">
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-[var(--color-text)]">
            {stage.label}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
            {stage.note}
          </p>
        </div>
      ))}
    </div>
  );
}
