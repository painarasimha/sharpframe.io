import { llmsTxt } from "@/lib/llms";

/**
 * Served from a path with a file extension, so `trailingSlash: true` does not
 * 308 it to `/llms.txt/` — the same reason `/og.png` is a route rather than a
 * file-convention image.
 */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
