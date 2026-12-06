export interface Contribution {
  repo: string;
  repoUrl: string;
  prTitle: string;
  prUrl: string;
  description: string;
  mergedAt: string;
  type: "bug fix" | "feature" | "docs" | "refactor" | "test";
}

export const contributions: Contribution[] = [
  {
    repo: "open-metadata/OpenMetadata",
    repoUrl: "https://github.com/open-metadata/OpenMetadata",
    prTitle: "Fix incident summary date filter",
    prUrl: "https://github.com/open-metadata/OpenMetadata/pull/39576",
    description: "Resolved filtering bugs in incident summaries across large-scale enterprise metadata graphs.",
    mergedAt: "Dec 2026",
    type: "bug fix",
  },
  {
    repo: "OpsiMate/OpsiMate",
    repoUrl: "https://github.com/OpsiMate/OpsiMate",
    prTitle: "Fix JWT secret security vulnerability",
    prUrl: "https://github.com/OpsiMate/OpsiMate/pull/1466",
    description: "Patched authentication security flaw by enforcing robust JWT secret validation and handling.",
    mergedAt: "Nov 2026",
    type: "bug fix",
  },
  {
    repo: "OpsiMate/OpsiMate",
    repoUrl: "https://github.com/OpsiMate/OpsiMate",
    prTitle: "Reusable LabeledField component",
    prUrl: "https://github.com/OpsiMate/OpsiMate/pull/1412",
    description: "Engineered a reusable, type-safe form field component to streamline UI consistency across dashboards.",
    mergedAt: "Nov 2026",
    type: "refactor",
  },
  {
    repo: "OpsiMate/OpsiMate",
    repoUrl: "https://github.com/OpsiMate/OpsiMate",
    prTitle: "Fix alert action ordering and dashboard spacing",
    prUrl: "https://github.com/OpsiMate/OpsiMate/pull/1461",
    description: "Corrected critical alert action sequencing and UI spacing issues in the monitoring dashboard.",
    mergedAt: "Nov 2026",
    type: "bug fix",
  },
];