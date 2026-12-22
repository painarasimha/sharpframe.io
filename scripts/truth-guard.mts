/**
 * Runs the truth guard before a production build (docs/PLAN.md T0.4).
 *
 * In development it reports and carries on, so a half-written page can still
 * be previewed with its amber boxes showing. In production it exits non-zero,
 * so a placeholder cannot reach a visitor.
 */
import { formatReport, runTruthGuard } from "../src/lib/truth-guard.ts";

const root = process.cwd();
const result = runTruthGuard(root);
const report = formatReport(result);

// A Vercel preview is a production build of unfinished work: report, allow.
const enforcing =
  process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

if (report.trim()) {
  console.log(report);
}

console.log(
  `\ntruth guard: ${result.filesChecked} files, ` +
    `${result.violations.length} violation(s), ` +
    `${result.filteredMetrics.length} unverified metric(s).`,
);

if (result.violations.length > 0 && enforcing) {
  console.error(
    "\nProduction build stopped. Every visible word comes from docs/COPY.md, " +
      "and nothing unfinished ships (CLAUDE.md rules 1 to 4).",
  );
  process.exit(1);
}

if (result.violations.length > 0) {
  console.log(
    "Not enforcing here: this is not a production build, or it is a Vercel preview.",
  );
}
