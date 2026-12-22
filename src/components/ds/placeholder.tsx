/**
 * docs/DESIGN.md § Components: amber dashed box holding the `[FILL IN: …]`
 * text. Development only — the truth guard (T0.4) fails the production build
 * while any remain, which is why the text is rendered verbatim rather than
 * softened.
 *
 * CLAUDE.md rule 1: missing copy is never invented. It shows up here instead.
 *
 * truth-guard:ignore-file — it renders the placeholder box.
 */
export function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      data-placeholder="true"
      className={[
        "inline-block rounded-[6px] border border-dashed border-[#b45309] bg-[#fef3c7] px-2 py-1",
        "font-mono text-mono-label uppercase text-[#78350f]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {`[FILL IN: ${label}]`}
    </span>
  );
}
