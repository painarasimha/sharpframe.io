import type { ServicePage } from "../../types";
import { flags } from "../../site";

import { audit } from "./audit";
import { automationAi } from "./automation-ai";
import { fractional } from "./fractional";
import { operationsSystems } from "./operations-systems";
import { partnerships } from "./partnerships";
import { pilot } from "./pilot";

/** Every `/services/*` page, in the order docs/COPY.md lists them. */
export const servicePages: ServicePage[] = [
  pilot,
  audit,
  operationsSystems,
  automationAi,
  partnerships,
  fractional,
];

/** The ones that are actually built and linked right now. */
export function publishedServicePages(): ServicePage[] {
  return servicePages.filter(
    (page) => !page.gatedByFractionalFlag || flags.showFractional,
  );
}

export function findServicePage(slug: string): ServicePage | undefined {
  return publishedServicePages().find((page) => page.slug === slug);
}
