import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServicePageBody } from "@/components/service-page";
import { absoluteUrl } from "@/lib/seo";
import {
  findServicePage,
  publishedServicePages,
} from "@content/pages/services";

/**
 * One route for the six `/services/*` pages (docs/PLAN.md Step 3, group b).
 *
 * Only published services are generated: Fractional stays out until
 * `flags.showFractional` is true, so its URL 404s rather than existing
 * unlinked. `dynamicParams: false` means no other slug can be reached.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedServicePages().map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findServicePage(slug);
  if (!page) return {};

  const url = absoluteUrl(`/services/${slug}`);

  return {
    // COPY.md titles already end in "| Sharpframe".
    title: { absolute: page.meta.title },
    description: page.meta.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      url,
    },
  };
}

export default async function ServiceRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = findServicePage(slug);
  if (!page) notFound();

  return <ServicePageBody page={page} />;
}
