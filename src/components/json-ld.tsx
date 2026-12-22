/**
 * Renders a JSON-LD block.
 *
 * `JSON.stringify` is given no user input — every value comes from `content/`
 * — and `</script>` is escaped anyway, because a single stray closing tag in
 * copy would break out of the script element.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
