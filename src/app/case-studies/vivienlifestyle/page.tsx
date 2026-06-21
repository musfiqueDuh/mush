import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CircleDashed, Cpu, Layers3, ShoppingBag } from "lucide-react";
import { Section } from "@/components/section";
import { CaseStudyShell } from "@/components/case-study/case-study-shell";
import { StoryReveal } from "@/components/case-study/story-reveal";

const quickNav = [
  { href: "#overview", label: "Overview" },
  { href: "#shopify", label: "Why Not Shopify" },
  { href: "#foundation", label: "Foundation" },
  { href: "#conversion", label: "CTA" },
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
    "Focused Vivien Lifestyle case study covering the hero narrative, platform decision, future foundation, and contact CTA.",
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

export default function VivienLifestyleCaseStudyPage() {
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
                  Vivien Lifestyle - Full-Stack Commerce Case Study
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
                    href="#shopify"
                    className="inline-flex items-center gap-2 border border-button bg-button px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
                  >
                    See why it was custom built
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

        <Section id="shopify" data-case-section className="py-[clamp(4rem,8vw,6rem)]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
            <div>
              <SectionLead
                eyebrow="The platform decision"
                title="Why build from scratch when Shopify exists?"
                body="This answer stays commercially grounded: respect the platform, then explain why it did not fit this business model."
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
        </Section>

        <Section id="foundation" data-case-section className="py-[clamp(4rem,8vw,6rem)]">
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
