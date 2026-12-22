/**
 * Runs the truth guard (docs/PLAN.md T0.4).
 *
 *   npm run truth-guard            the source scan, before the build
 *   npm run truth-guard:rendered   the prerendered HTML, after it
 *
 * The source scan is an early warning and never fails a build: it cannot tell
 * a draft that is never rendered from a page that is. The rendered scan is the
 * one that stops a release, because it sees what a visitor would see.
 */
import {
  formatReport,
  runRenderedGuard,
  runTruthGuard,
} from "../src/lib/truth-guard.ts";

const mode = process.argv[2] === "--rendered" ? "rendered" : "source";
const root = process.cwd();

/**
 * Enforce on a real production deploy, and anywhere `TRUTH_GUARD_ENFORCE=1`
 * says to. NODE_ENV is not used: `prebuild` and `postbuild` are npm lifecycle
 * steps that run outside Next, so nothing has set it to "production" by then,
 * and keying on it would have meant the guard never fired on Vercel at all.
 */
const enforcing =
  mode === "rendered" &&
  (process.env.TRUTH_GUARD_ENFORCE === "1" ||
    process.env.VERCEL_ENV === "production");

const result =
  mode === "rendered" ? runRenderedGuard(root) : runTruthGuard(root);
const report = formatReport(result);

if (report.trim()) console.log(report);

console.log(
  `\ntruth guard (${mode}): ${result.filesChecked} ` +
    `${mode === "rendered" ? "page" : "file"}(s), ` +
    `${result.violations.length} violation(s), ` +
    `${result.filteredMetrics.length} unverified metric(s).`,
);

if (mode === "rendered" && result.filesChecked === 0) {
  console.error(
    "\nNo prerendered pages found under .next/server/app. The guard checked " +
      "nothing, which is not the same as passing.",
  );
  if (enforcing) process.exit(1);
}

if (result.violations.length === 0) process.exit(0);

if (enforcing) {
  console.error(
    "\nRelease stopped. Nothing unfinished ships (CLAUDE.md rules 1 to 4).",
  );
  process.exit(1);
}

console.log(
  mode === "source"
    ? "Reporting only: the source scan never fails a build. The check that " +
        "counts runs on the rendered pages after the build."
    : "Not enforcing here: set TRUTH_GUARD_ENFORCE=1, or deploy to production.",
);
