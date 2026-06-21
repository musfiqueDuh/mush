import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CircleDashed, Cpu, Layers3, ShoppingBag } from "lucide-react";
import { Section } from "@/components/section";
import { CaseStudyShell } from "@/components/case-study/case-study-shell";
import { ImagePlaceholder } from "@/components/case-study/image-placeholder";
import { LensesShowcase } from "@/components/case-study/lenses-showcase";
import { OrderLifecycleTimeline } from "@/components/case-study/order-lifecycle-timeline";
import { ProofLinks, type ProofLink } from "@/components/case-study/proof-links";
import { StackCommandDeck } from "@/components/case-study/stack-command-deck";
import { StoryReveal } from "@/components/case-study/story-reveal";
import { ZoomableImage } from "@/components/case-study/zoomable-image";

const quickNav = [
  { href: "#overview", label: "Overview" },
  { href: "#lenses", label: "Lenses" },
  { href: "#system", label: "System" },
  { href: "#stack", label: "Stack" },
];

const proofMap: Record<string, ProofLink[]> = {
  journal: [
    {
      href: "/docs/vivien-master-journal",
      label: "Open the master journal",
      note: "Core positioning, section rationale, and the narrative spine behind the case study.",
    },
  ],
  creative: [
    {
      href: "/docs/vivien-creative-control",
      label: "Read creative control notes",
      note: "Admin governance, order intelligence, and why this behaves more like a system than a CMS.",
    },
  ],
  performance: [
    {
      href: "/docs/vivien-performance-infrastructure",
      label: "Inspect performance + infrastructure proof",
      note: "Caching, image strategy, deployment, and the engineering choices behind production readiness.",
    },
  ],
  future: [
    {
      href: "/docs/vivien-future-strategy",
      label: "See future strategy roadmap",
      note: "The extension path for retention, automation, analytics, and business intelligence.",
    },
  ],
  proof: [
    {
      href: "/docs/vivien-claims-proof-gaps",
      label: "Review claims + proof gaps",
      note: "What can be stated confidently today, what still needs proof, and how to keep the case study credible.",
    },
  ],
};

const lenses = [
  {
    id: "builder",
    title: "From vague idea to live product. Alone.",
    body:
      "There was no fixed spec, no handoff package, and no larger team buffering the hard decisions. The page has to show ownership under ambiguity just as clearly as it shows implementation skill.",
    cards: [
      "Live deployment on a VPS with PM2 and Nginx, not a localhost demo.",
      "Storefront, checkout, admin, media pipeline, order workflow, and deployment shipped solo in one month.",
      "Scope was shaped by business need rather than technical novelty.",
    ],
  },
  {
    id: "seller",
    title: "Every design decision was a revenue decision.",
    body:
      "The storefront was shaped to earn trust, reduce friction, and support real buying behavior in a local market. This is a conversion story, not only a visual story.",
    cards: [
      "Product pages are persuasive, mobile-first, and built around trust.",
      "Local payment workflows reflect how customers actually pay.",
      "Promotional placements are admin-controlled and merchandiseable.",
      "Custom order capture replaces off-platform chat chaos.",
    ],
  },
  {
    id: "developer",
    title: "Built like operational software. Not a demo.",
    body:
      "The system needs relational integrity, deliberate caching, a real media pipeline, and type-safe workflows because the business depends on them.",
    cards: [
      "Prisma + PostgreSQL model the real entities behind the business.",
      "Storefront data uses tagged caching and deliberate revalidation.",
      "Sharp + R2 process and serve product imagery as production assets.",
      "Zod + typed flows reduce ambiguity across checkout and admin behavior.",
    ],
  },
  {
    id: "designer",
    title: "The interface had to feel like the product it was selling.",
    body:
      "Warmth, ritual, amber light, and editorial pacing are part of the commercial value. The emotional surface is a business decision.",
    cards: [
      "Burgundy and amber atmosphere were selected for brand fit, not trend fit.",
      "Motion guides attention and dwell time rather than showing off.",
      "Mobile and desktop are composed differently on purpose.",
      "Storefront and admin speak two different UX languages from one system.",
    ],
  },
];

const lifecycle: [string, string][] = [
  ["Discovery", "Search, filters, collection logic, promo slots, and gallery cards shape first contact."],
  ["Product decision", "Standard purchase or guided custom order path captures structured intent."],
  ["Checkout validation", "Business rules protect payment state, availability, and product integrity."],
  ["Record creation", "Customer, address, order, payment, custom config, and events are written together."],
  ["Stock update", "Inventory changes at the right product or variant level."],
  ["Admin notification", "The operator gets immediate order context inside the protected admin."],
];

const roadmap = [
  ["Revenue intelligence", "Turns design decisions into measurable outcomes."],
  ["Post-purchase retention", "Creates repeat-buying loops instead of one-off sales."],
  ["Support automation", "Cuts repetitive operator workload as order volume grows."],
  ["Subscription commerce", "Moves toward relationship revenue."],
  ["Advanced merchandising", "Makes the catalog an active selling surface."],
  ["Multi-channel feeds", "Centralizes commerce data across platforms."],
  ["Business intelligence", "Supports decisions, not only tasks."],
];

export const metadata: Metadata = {
  title: "Vivien Lifestyle Case Study",
  description:
    "Narrative landing page for the Vivien Lifestyle full-stack commerce case study with guided proof documents and media placeholders.",
};

function SectionLead({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <StoryReveal className="max-w-4xl">
      <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">{eyebrow}</p>
      <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.94] tracking-[-0.05em] text-foreground">
        {title}
      </h2>
      {body ? <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{body}</p> : null}
    </StoryReveal>
  );
}

export default function VivienCaseStudyPage() {
  return (
    <CaseStudyShell>
      <main className="min-h-screen bg-background text-foreground">
        <nav className="sticky top-0 z-50 border-b border-border bg-[#211c1c]/88 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-8 lg:px-10 xl:px-16">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-accent-pink/35 bg-accent-pink/10 text-accent-pink">
                <CircleDashed className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-accent-cyan">
                  Case Study
                </p>
                <span className="text-sm font-semibold tracking-[0.06em] text-foreground">
                  Vivien Lifestyle
                </span>
              </div>
            </div>
            <div className="hidden items-center gap-5 text-sm text-muted lg:flex">
              {quickNav.map((item) => (
                <a key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              ))}
            </div>
            <Link
              href="#conversion"
              className="border border-button bg-button px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
            >
              Let&apos;s talk
            </Link>
          </div>
        </nav>

        <section id="overview" data-case-section className="relative overflow-hidden border-b border-border">
          <div
            data-case-parallax
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,193,204,0.15),transparent_22%),radial-gradient(circle_at_84%_16%,rgba(168,218,220,0.12),transparent_22%),radial-gradient(circle_at_50%_90%,rgba(179,156,208,0.12),transparent_26%)]"
          />
          <Section className="relative py-[clamp(4rem,10vw,8rem)]">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(22rem,0.88fr)] lg:items-end">
              <StoryReveal>
                <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                  Vivien Lifestyle — Full-Stack Commerce Case Study
                </p>
                <h1 className="max-w-4xl font-display text-[clamp(3.2rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.06em]">
                  I didn&apos;t build a candle store.
                  <br />
                  <span className="text-accent-pink">I built the machinery behind one.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
                  One brand. One month. One builder. A live storefront, a structured order system,
                  a protected admin, and a production deployment built from scratch as one coherent product.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#problem"
                    className="inline-flex items-center gap-2 border border-button bg-button px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
                  >
                    See how it was built
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <Link
                    href="/docs/vivien-master-journal"
                    className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan"
                  >
                    Open documentation
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {[
                    ["One brand", "Single project scope anchored to a real business."],
                    ["One month", "Clear delivery constraint, real implementation pressure."],
                    ["One builder", "Design, engineering, systems, and deployment owned end-to-end."],
                  ].map(([title, note]) => (
                    <div key={title} className="border border-border bg-black/14 p-4">
                      <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                        {title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-muted">{note}</p>
                    </div>
                  ))}
                </div>
              </StoryReveal>

              <StoryReveal delay={0.08}>
                <figure className="border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.18))] p-4 shadow-[0_22px_60px_rgba(0,0,0,0.16)]">
                  <div className="relative aspect-[4/5] overflow-hidden border border-accent-pink/20 bg-[#1b1717]">
                    <Image
                      src="/hero1.webp"
                      alt="Vivien Lifestyle case study hero surface"
                      fill
                      priority
                      className="object-cover"
                      sizes="(min-width: 1024px) 36vw, 100vw"
                    />
                  </div>
                </figure>
              </StoryReveal>
            </div>
          </Section>
        </section>

        <Section id="problem" data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(20rem,0.92fr)]">
            <StoryReveal data-case-panel className="border border-border bg-surface p-6 md:p-8">
              <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-pink">
                The starting point
              </p>
              <div className="max-w-2xl space-y-5 text-base leading-8 text-muted">
                <p>
                  Most businesses in this category reach for a template. Shopify, a theme, a few plugins, done.
                </p>
                <p className="font-display text-3xl leading-tight tracking-[-0.03em] text-foreground">
                  That works. Until it doesn&apos;t.
                </p>
                <p>
                  Until the checkout doesn&apos;t match how local customers actually pay. Until the
                  owner is spending more time in customer chat than making candles. Until the store feels
                  like every other store and the brand disappears into the platform.
                </p>
                <p>
                  Vivien Lifestyle needed a commerce system shaped around the actual business: its products,
                  its customers, its operator, and its market.
                </p>
              </div>
            </StoryReveal>

            <StoryReveal
              delay={0.08}
              data-case-panel
              className="flex flex-col justify-between border border-accent-pink/20 bg-[linear-gradient(180deg,rgba(255,193,204,0.08),rgba(0,0,0,0.12))] p-6 md:p-8"
            >
              <blockquote className="font-display text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.18] tracking-[-0.04em] text-foreground">
                “The goal wasn&apos;t to build pages. The goal was to build an operating system for a real brand.”
              </blockquote>
              <p className="mt-8 text-sm leading-7 text-muted">
                This quote wants a pinned ScrollTrigger treatment in the next pass. For now it works as
                the framing counterweight to the problem narrative.
              </p>
            </StoryReveal>
          </div>
          <StoryReveal className="mt-6">
            <ProofLinks links={proofMap.journal} />
          </StoryReveal>
        </Section>

        <section data-case-section className="border-y border-border bg-[#262626]">
          <Section className="py-[clamp(4rem,8vw,6rem)]">
            <SectionLead
              eyebrow="What was built"
              title="Not a storefront. Not an admin panel. Not a portfolio mockup."
              body="This section should feel like a reset in the story. It reframes the project before the visitor can file it under the wrong category."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                "A commerce interface designed for how customers actually browse and buy.",
                "A structured order system that turns custom requests into operational records.",
                "A protected admin that governs storefront behavior, not just content.",
                "A media pipeline that processes, versions, and serves product imagery at scale.",
                "A notification layer that keeps the operator in sync with incoming orders.",
                "A production deployment, live on a VPS and managed as real infrastructure.",
              ].map((item, index) => (
                <StoryReveal
                  key={item}
                  delay={index * 0.04}
                  data-case-panel
                  className="border border-border bg-surface p-5 md:p-6"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-accent-pink">
                    System 0{index + 1}
                  </p>
                  <p className="mt-4 text-base leading-8 text-foreground">{item}</p>
                </StoryReveal>
              ))}
            </div>

            <StoryReveal className="mt-8">
              <p className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-foreground">
                Six systems. One codebase. One builder.
              </p>
            </StoryReveal>
          </Section>
        </section>

        <Section id="lenses" data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <SectionLead
            eyebrow="The same project seen four ways"
            title="Because good product work has to hold up from every angle."
            body="This is where the page becomes multi-audience. Each lens needs a distinct claim, a clear body, and compact proof instead of a wall of explanation."
          />

          <div className="mt-10">
            <LensesShowcase lenses={lenses} />
          </div>

          <StoryReveal className="mt-6">
            <ProofLinks links={[...proofMap.journal, ...proofMap.creative, ...proofMap.performance]} />
          </StoryReveal>
        </Section>

        <section id="system" data-case-section className="border-y border-border bg-[#262626]">
          <Section className="py-[clamp(4rem,8vw,6rem)]">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.95fr)]">
              <div>
                <SectionLead
                  eyebrow="How one order moves through the system"
                  title="The best way to understand the depth of the build is to follow one order all the way through."
                  body="This is the operational proof section. It should read concrete, sequential, and undeniable."
                />

                <div className="mt-8">
                  <OrderLifecycleTimeline items={lifecycle} />
                </div>

                <StoryReveal className="mt-8 max-w-2xl">
                  <p className="text-base leading-8 text-foreground">
                    The product isn&apos;t only optimized for the customer who buys. It&apos;s optimized
                    for the person who has to fulfill the order, update the inventory, and run the business tomorrow.
                  </p>
                </StoryReveal>
              </div>

              <div className="grid gap-4">
                <StoryReveal delay={0.08}>
                  <figure className="border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.18))] p-4 shadow-[0_22px_60px_rgba(0,0,0,0.16)]">
                    <ZoomableImage
                      src="/business_pipeline_diagram.svg"
                      alt="Vivien Lifestyle business pipeline diagram"
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      frameClassName="min-h-[30rem] border-b border-accent-cyan/20 p-4 md:min-h-[34rem]"
                      imageClassName="mx-auto max-h-[34rem] w-auto max-w-full"
                      backgroundClassName="bg-white"
                      ctaLabel="Click to view"
                    />
                  </figure>
                </StoryReveal>
                <StoryReveal delay={0.12}>
                  <ImagePlaceholder
                    code="VIV-03"
                    title="Admin notification state"
                    note="Reserve this for the push alert, protected admin snapshot, or the operator-facing order context."
                    ratio="landscape"
                  />
                </StoryReveal>
              </div>
            </div>

            <StoryReveal className="mt-6">
              <ProofLinks links={proofMap.creative} />
            </StoryReveal>
          </Section>
        </section>

        <Section data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
            <div>
              <SectionLead
                eyebrow="The platform decision"
                title="Why build from scratch when Shopify exists?"
                body="This answer has to stay calm and commercially grounded. Respect the platform, then explain why it did not fit this business model."
              />
              <StoryReveal className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-muted">
                <p>
                  Shopify is a good product. This wasn&apos;t a rejection of Shopify. It was a recognition that Shopify was built for a different business model than this one.
                </p>
                <p>
                  This business needed control over custom order collection, local payment workflows, storefront governance, and brand presentation without being boxed into a theme layer.
                </p>
                <p>
                  A custom build took longer to ship initially, but it gave the business ownership over data, control over experience, and freedom from recurring platform cost for mismatched capabilities.
                </p>
              </StoryReveal>
            </div>

            <StoryReveal delay={0.08} data-case-panel className="border border-border bg-surface p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-accent-pink">Decision test</p>
              <p className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground">
                The stack was chosen to serve this business. Not to demonstrate the stack.
              </p>
            </StoryReveal>
          </div>

          <StoryReveal className="mt-6">
            <ProofLinks links={proofMap.journal} />
          </StoryReveal>
        </Section>

        <section id="stack" data-case-section className="border-y border-border bg-[#262626]">
          <Section className="py-[clamp(4rem,8vw,6rem)]">
            <SectionLead
              eyebrow="System runtime"
              title="The stack reads more clearly as a live command surface than a badge wall."
              body="Each icon enters as the system reveals itself. The names stay out of the visual field and the rationale appears like terminal output instead."
            />

            <div className="mt-10">
              <StackCommandDeck />
            </div>

            <StoryReveal className="mt-6">
              <ProofLinks links={proofMap.performance} />
            </StoryReveal>
          </Section>
        </section>

        <Section data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,0.95fr)]">
            <div>
              <SectionLead
                eyebrow="The admin isn&apos;t a dashboard. It&apos;s a command center."
                title="The admin doesn&apos;t control content. It controls behavior."
                body="This section makes the governance argument. The length of the control list is part of the evidence."
              />
              <div className="mt-6 space-y-3 text-sm leading-7 text-muted">
                {[
                  "Single product or variant-based selling mode",
                  "Size-driven variant rows with SKU, stock, weight, price, and discount fields",
                  "Fragrance and color catalogs per product",
                  "Custom order enablement and buy-by-photo logic",
                  "Bulk order messaging, fair-only states, and special channel behavior",
                  "Tags, labels, collections, and highlights for search and merchandising",
                ].map((item, index) => (
                  <StoryReveal
                    key={item}
                    delay={index * 0.035}
                    data-case-panel
                    className="border border-border bg-black/12 p-4"
                  >
                    {item}
                  </StoryReveal>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <StoryReveal delay={0.08}>
                <ImagePlaceholder
                  code="VIV-04"
                  title="Admin product editor"
                  note="Use this for the condensed screenshot with animated callout labels in the motion pass."
                  ratio="portrait"
                />
              </StoryReveal>
              <StoryReveal delay={0.12}>
                <ImagePlaceholder
                  code="VIV-05"
                  title="Storefront governance proof"
                  note="Secondary image slot for tags, highlights, channel states, or search behavior evidence."
                  ratio="landscape"
                />
              </StoryReveal>
            </div>
          </div>

          <StoryReveal className="mt-6">
            <ProofLinks links={proofMap.creative} />
          </StoryReveal>
        </Section>

        <section data-case-section className="border-y border-border bg-[#262626]">
          <Section className="py-[clamp(4rem,8vw,6rem)]">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,0.95fr)]">
              <div>
                <SectionLead
                  eyebrow="Performance as a product decision"
                  title="Speed on a candle store is a trust concern before it is an engineering concern."
                  body="This section should stay specific, restrained, and persuasive through implementation choices rather than benchmark theatrics."
                />
                <div className="mt-6 grid gap-3">
                  {[
                    "Storefront data is cached and revalidated deliberately.",
                    "Images are served as processed 400, 900, and 1600px webp variants.",
                    "Catalog rendering is incremental rather than all-at-once.",
                    "Mobile and desktop composition are tuned separately.",
                    "Loading states are designed, not empty.",
                  ].map((item, index) => (
                    <StoryReveal
                      key={item}
                      delay={index * 0.03}
                      data-case-panel
                      className="border border-border bg-surface p-4 text-sm leading-7 text-muted"
                    >
                      {item}
                    </StoryReveal>
                  ))}
                </div>
                <StoryReveal className="mt-8 max-w-2xl">
                  <p className="text-base leading-8 text-foreground">
                    These decisions protect attention and preserve the premium impression before the customer has even committed to trust the brand.
                  </p>
                </StoryReveal>
              </div>

              <StoryReveal delay={0.1}>
                <ImagePlaceholder
                  code="VIV-06"
                  title="Performance proof surface"
                  note="Reserve for loading-state comparisons, architecture proof graphics, or mobile speed-oriented surface design."
                  ratio="portrait"
                />
              </StoryReveal>
            </div>

            <StoryReveal className="mt-6">
              <ProofLinks links={[...proofMap.performance, ...proofMap.proof]} />
            </StoryReveal>
          </Section>
        </section>

        <Section data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <SectionLead
            eyebrow="This isn&apos;t where the system ends"
            title="The platform is a foundation with defined extension points, not a finished brochure site."
            body="This is where the project stops being only about Vivien and starts becoming relevant to future clients in adjacent categories."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {roadmap.map(([title, note], index) => (
              <StoryReveal
                key={title}
                delay={index * 0.035}
                data-case-panel
                className="border border-border bg-surface p-5"
              >
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{note}</p>
              </StoryReveal>
            ))}
          </div>

          <StoryReveal className="mt-8 max-w-4xl">
            <p className="text-base leading-8 text-foreground">
              The same architecture can be reshaped for premium product brands, local service businesses,
              or any business that needs structured order capture, admin governance, and an experience
              worth returning to. The pattern is transferable. The thinking is the product.
            </p>
          </StoryReveal>

          <StoryReveal className="mt-6">
            <ProofLinks links={proofMap.future} />
          </StoryReveal>
        </Section>

        <section id="conversion" data-case-section className="border-t border-border bg-[#232323]">
          <Section className="py-[clamp(4rem,8vw,6rem)]">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.9fr)]">
              <StoryReveal className="max-w-3xl">
                <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-pink">What comes next</p>
                <div className="space-y-5 text-base leading-8 text-muted">
                  <p>
                    If you need someone who can own a product problem from the first wireframe to the live server, this is the work that demonstrates that.
                  </p>
                  <p>
                    If you&apos;re building something where brand, engineering, operations, and business logic have to work together, this system is the clearest signal of how that thinking translates into execution.
                  </p>
                  <p>
                    If you want a builder who understands that the backend matters as much as the storefront because the client is also the operator, this is the case study to read closely.
                  </p>
                </div>
              </StoryReveal>

              <StoryReveal
                delay={0.08}
                data-case-panel
                className="grid gap-4 border border-border bg-surface p-6"
              >
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex items-center justify-center gap-2 border border-button bg-button px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
                >
                  Let&apos;s talk
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/docs/vivien-master-journal"
                  className="inline-flex items-center justify-center gap-2 border border-border px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan"
                >
                  Read the full documentation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 border border-border px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-foreground"
                >
                  Download PDF summary
                  <ArrowDown className="h-4 w-4" />
                </a>
                <div className="grid gap-3 pt-2 text-sm leading-7 text-muted">
                  <p>For founders and business owners: if you need a digital system that runs your business, not just represents it.</p>
                  <p>For engineering teams and recruiters: if you&apos;re evaluating full-stack judgment, production ownership, and systems thinking.</p>
                  <p>For agencies and consultancies: if you need a builder who can plug into a complex product and own a surface end-to-end.</p>
                </div>
              </StoryReveal>
            </div>
          </Section>
        </section>

        <footer className="border-t border-border">
          <Section className="py-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Vivien Lifestyle Case Study
                </p>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Full-stack commerce platform designed and built solo.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                  {[Cpu, Layers3, ShoppingBag].map((Icon, index) => (
                    <span key={index} className="inline-flex items-center gap-2 border border-border px-3 py-2">
                      <Icon className="h-3.5 w-3.5" />
                      {index === 0
                        ? "Next.js 16 · React 19"
                        : index === 1
                          ? "Prisma · PostgreSQL · Cloudflare R2"
                          : "Linux VPS · Nginx · PM2"}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link href="/docs/vivien-master-journal" className="text-accent-cyan">
                  Full documentation
                </Link>
                <a href="#" className="text-foreground">
                  LinkedIn
                </a>
                <a href="mailto:hello@example.com" className="text-foreground">
                  Contact
                </a>
              </div>
            </div>
          </Section>
        </footer>
      </main>
    </CaseStudyShell>
  );
}
