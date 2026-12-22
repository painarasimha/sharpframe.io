/**
 * The placeholder marker (CLAUDE.md rule 1).
 *
 * A value the founder has not supplied yet renders as a visible amber box in
 * development, and the truth guard fails the production build while any
 * remain, so an unanswered question can never reach a visitor.
 *
 * This lives in `src/lib` rather than `content/` on purpose: `content/` holds
 * copy, and the guard lets nothing there excuse itself from the rules.
 *
 * truth-guard:ignore-file — it defines the marker.
 */

export type FillIn = `[FILL IN: ${string}]`;

/** True when a string still holds an unfilled placeholder. */
export function isFillIn(value: string): boolean {
  return value.includes("[FILL IN:");
}
