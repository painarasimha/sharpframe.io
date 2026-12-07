import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Button,
  Card,
  Footer,
  Header,
  MonoLabel,
  Placeholder,
  Rule,
  Section,
  Wordmark,
} from "@/components/ds";

/**
 * T0.2 acceptance: a hidden /styleguide route, development only, excluded
 * from production and from the sitemap, showing every base component in the
 * light layout at 375 and 1280 px.
 *
 * This is a developer tool, not a page of the site: the headings below name
 * components. Every string that is real site copy is quoted from
 * docs/COPY.md, and anything the founder has not supplied yet renders as a
 * Placeholder, exactly as it will on the real pages.
 */
export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const navItems = [{ label: "Our approach", href: "/#approach" }];
const cta = { label: "Book a call", href: "/book" };
const menuLabels = { open: "Menu", close: "Close" };

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className="bg-paper">
      <Section className="py-10 lg:py-14">
        <MonoLabel>T0.2 · DESIGN SYSTEM</MonoLabel>
        <h1 className="mt-3 text-h2">Styleguide</h1>
        <p className="measure mt-4 text-body text-soft">
          Development only. The header and footer wrapping this page are the
          pre-redesign ones; T1.1 replaces them with the components below.
        </p>
      </Section>

      <Rule />

      <Spec name="Colour tokens">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            ["--ink", "bg-ink"],
            ["--ink-deep", "bg-ink-deep"],
            ["--paper", "bg-paper"],
            ["--card", "bg-card"],
            ["--soft", "bg-soft"],
            ["--line", "bg-line"],
            ["--accent", "bg-accent"],
            ["--accent-soft", "bg-accent-soft"],
            ["--on-dark", "bg-on-dark"],
            ["--on-dark-soft", "bg-on-dark-soft"],
          ].map(([token, className]) => (
            <li key={token}>
              <span
                className={`block h-16 rounded-[12px] border border-line ${className}`}
              />
              <MonoLabel className="mt-2">{token}</MonoLabel>
            </li>
          ))}
        </ul>
      </Spec>

      <Spec name="Type scale">
        <div className="space-y-5">
          <p className="text-display">Display · 40 → 64</p>
          <p className="text-h2">Heading 2 · 28 → 40</p>
          <p className="text-h3">Heading 3 · 20 → 22</p>
          <p className="text-body-lg measure">Body large · 18 → 20</p>
          <p className="text-body measure">Body · 16 → 17</p>
          <p className="text-small">Small · 14</p>
          <MonoLabel>Mono label · 12</MonoLabel>
        </div>
      </Spec>

      <Spec name="Wordmark">
        <Wordmark>Sharpframe</Wordmark>
      </Spec>

      <Spec name="MonoLabel">
        <div className="space-y-2">
          <MonoLabel>01 · STUDY</MonoLabel>
          <MonoLabel>RENTAL &amp; FLEET · COASTAL KARNATAKA</MonoLabel>
        </div>
      </Spec>

      <Spec name="Button">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/book">Book a discovery call</Button>
          <Button href="/#approach" variant="secondary">
            Explore our approach
          </Button>
          <Button href="/book" variant="text">
            Talk to us about an audit
          </Button>
        </div>
      </Spec>

      <Spec name="Card">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card as="li">
            <MonoLabel>REVENUE</MonoLabel>
            <h3 className="mt-2 text-h3">Enquiries slip away.</h3>
            <p className="mt-2 text-body text-soft">
              Leads arrive on WhatsApp, calls and Instagram. Follow-ups depend
              on someone remembering, and some never happen.
            </p>
          </Card>
          <Card as="li">
            <MonoLabel>OPERATIONS</MonoLabel>
            <h3 className="mt-2 text-h3">The work runs on memory.</h3>
            <p className="mt-2 text-body text-soft">
              Orders, bookings and job details live in chats, registers and one
              person&rsquo;s head. When that person is away, things stop.
            </p>
          </Card>
        </ul>
      </Spec>

      <Spec name="Rule">
        <Rule />
      </Spec>

      <Spec name="Placeholder">
        <div className="flex flex-wrap gap-3">
          <Placeholder label="founder photo" />
          <Placeholder label="2–3 blurred screenshots" />
        </div>
      </Spec>

      <Spec name="Section · grid background">
        <p className="text-body text-soft">
          The motif below belongs behind the hero and the SCALE diagram only.
        </p>
      </Spec>

      <Section grid innerClassName="py-0">
        <MonoLabel>BUSINESS SYSTEMS &amp; AI ENGINEERING</MonoLabel>
        <h2 className="measure mt-4 text-display">
          Your next stage of growth needs better systems.
        </h2>
      </Section>

      <Spec name="Section · dark band">
        <p className="text-body text-soft">
          Used for the philosophy line and the final CTA only.
        </p>
      </Spec>

      <Section tone="dark">
        <p className="text-h2 measure">
          Fit the system to the people. Then add AI.
        </p>
        <p className="mt-4 text-body-lg text-on-dark-soft measure">
          We start with how your team actually works, not with a tool to sell
          you.
        </p>
      </Section>

      <Spec name="Header · static preview">
        <div className="overflow-hidden rounded-[12px] border border-line [&_header]:static">
          <Header
            wordmark="Sharpframe"
            homeLabel="Sharpframe"
            navItems={navItems}
            cta={cta}
            menuLabels={menuLabels}
          />
        </div>
      </Spec>

      <Spec name="Footer">
        <div className="overflow-hidden rounded-[12px] border border-line">
          <Footer
            tagline="Find the bottlenecks. Engineer the solution. Build for what's next."
            locationLine="Based in Udupi, Karnataka."
            contacts={[
              { label: "Email", value: <Placeholder label="email" /> },
              {
                label: "WhatsApp",
                value: <Placeholder label="WhatsApp number" />,
              },
            ]}
            socialLinks={[
              { label: "LinkedIn", href: "https://www.linkedin.com" },
              { label: "Instagram", href: "https://www.instagram.com" },
            ]}
            legalLine={
              <>
                © 2026 <Placeholder label="legal business name" />
              </>
            }
            links={[{ label: "Privacy", href: "/privacy" }]}
          />
        </div>
      </Spec>
    </div>
  );
}

function Spec({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <Section className="py-10 lg:py-14">
      <MonoLabel className="mb-5">{name}</MonoLabel>
      {children}
    </Section>
  );
}
