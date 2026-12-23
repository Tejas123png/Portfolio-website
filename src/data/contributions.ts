export interface Contribution {
  id: string;
  repository: string;
  contribution: string;
  technology: string;
  status: "Merged" | "Open" | "Under review";
  url: string;
}

export const contributions: Contribution[] = [
  {
    id: "layer5-pr-289",
    repository: "Layer5 Academy",
    contribution:
      "Improved Quick Start documentation by fixing prerequisite instructions (PR #289).",
    technology: "Documentation",
    status: "Merged",
    url: "https://github.com/layer5io/layer5-academy/pull/289",
  },
  {
    id: "layer5-pr-285",
    repository: "Layer5 Academy",
    contribution:
      "Fixed Istio navigation links to improve documentation navigation (PR #285).",
    technology: "Documentation",
    status: "Merged",
    url: "https://github.com/layer5io/layer5-academy/pull/285",
  },
];
