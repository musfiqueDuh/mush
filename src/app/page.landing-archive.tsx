import Link from "next/link";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BadgeInfo,
  Bookmark,
  BriefcaseBusiness,
  Camera,
  Code2,
  Flame,
  Mail,
  MessageCircleMore,
  MessageSquareShare,
  MonitorPlay,
  Orbit,
  Ghost,
  SwatchBook,
} from "lucide-react";
import { KeywordStack } from "@/components/keyword-stack";
import { PortfolioShell } from "@/components/portfolio-shell";
import { ProfileScene } from "@/components/profile-scene";
import { SectionNav } from "@/components/section-nav";
import { Section } from "@/components/section";

const navItems = [
  { href: "#identity", label: "Identity" },
  { href: "#works", label: "Works" },
  { href: "#profile", label: "Profile" },
  { href: "#studies", label: "Studies" },
  { href: "#links", label: "Links" },
];

const heroBadges = ["Past Works", "Reviews", "Contributions", "Projects"];

const keywords = [
  "Visual Designing",
  "Tech Consulting",
  "Digital Experience",
  "Video & Motion Designer",
  "Software Development & Designing",
];

const featuredWorks = [
  {
    title: "Shopify Experience",
    tags: ["UX", "Frontend", "Ecommerce"],
    note: "Store architecture, polish, theme logic, and performance-aware interface decisions.",
    href: "#",
  },
  {
    title: "Buno Brand Designing",
    tags: ["Branding", "System", "Visual"],
    note: "Identity direction, visual language, and assets that support a recognizable brand presence.",
    href: "#",
  },
  {
    title: "Vivien Lifestyle",
    tags: ["Renovation", "Workflow", "Automation"],
    note: "Renovation thinking blended with workflow automation to improve day-to-day business flow.",
    href: "/case-studies/vivienlifestyle",
  },
];

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
  rgb: string;
  note: string;
};

const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "#",
    icon: BriefcaseBusiness,
    color: "#0A66C2",
    rgb: "10, 102, 194",
    note: "Professional presence",
  },
  {
    label: "Facebook",
    href: "#",
    icon: MessageSquareShare,
    color: "#1877F2",
    rgb: "24, 119, 242",
    note: "Public updates",
  },
  {
    label: "Instagram",
    href: "#",
    icon: Camera,
    color: "#E1306C",
    rgb: "225, 48, 108",
    note: "Visual snapshots",
  },
  {
    label: "Snapchat",
    href: "#",
    icon: Ghost,
    color: "#FFFC00",
    rgb: "255, 252, 0",
    note: "Short-form moments",
  },
  {
    label: "Pinterest",
    href: "#",
    icon: Bookmark,
    color: "#E60023",
    rgb: "230, 0, 35",
    note: "Mood references",
  },
  {
    label: "Behance",
    href: "#",
    icon: SwatchBook,
    color: "#1769FF",
    rgb: "23, 105, 255",
    note: "Design case work",
  },
  {
    label: "Dribbble",
    href: "#",
    icon: Orbit,
    color: "#EA4C89",
    rgb: "234, 76, 137",
    note: "Shots and drafts",
  },
  {
    label: "GitHub",
    href: "#",
    icon: Code2,
    color: "#F5F5F5",
    rgb: "245, 245, 245",
    note: "Code and repos",
  },
  {
    label: "IndieHackers",
    href: "#",
    icon: Flame,
    color: "#FF6154",
    rgb: "255, 97, 84",
    note: "Build in public",
  },
  {
    label: "Reddit",
    href: "#",
    icon: MessageCircleMore,
    color: "#FF4500",
    rgb: "255, 69, 0",
    note: "Discussion threads",
  },
];

const knownFor = [
  "Visual Designing",
  "Tech Consulting",
  "Digital Experience",
  "Video & Motion Designer",
  "Software Development & Designing",
];

const interests = [
  "Cooking",
  "Homechef",
  "Food & Culture",
  "Gaming",
  "Discussion & Research",
  "Analysis",
  "Robotics",
  "Technical Consultations",
  "IoT Systems",
  "Embedded Systems",
];

const references = [
  "Past works and collaborations can be grouped into visual identity, digital product execution, and motion-focused storytelling.",
  "Reviews and contributions can become proof blocks with quotes, metrics, or recognizable brand marks.",
];

const experienceCards = [
  "Software engineering with a strong design lens",
  "Digital experience planning and interface systems",
  "Motion-oriented storytelling for products and brands",
];

export default function Home() {
  return (
    <PortfolioShell>
      <main className="flex flex-1 flex-col text-foreground">
        <SectionNav items={navItems} />

        <section
          id="identity"
          className="relative min-h-[100svh] overflow-hidden border-b border-border"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.1),rgba(18,18,18,0.76)),linear-gradient(145deg,rgba(168,218,220,0.14),transparent_34%),radial-gradient(circle_at_top_right,rgba(255,193,204,0.16),transparent_22%),linear-gradient(135deg,#3e3e3e_0%,#262626_45%,#1d1d1d_100%)]" />
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:25%_25%]" />

          <Section className="relative flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-0 md:px-8 lg:px-10 xl:px-16">
            <div className="grid min-h-[100svh] gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
              <div className="relative order-2 flex flex-col justify-end border-t border-border p-6 pb-[calc(7rem+env(safe-area-inset-bottom))] md:p-8 md:pb-32 lg:order-1 lg:border-r lg:border-t-0 lg:p-10 lg:pb-14">
                <div className="mb-6 flex flex-wrap gap-3">
                  {heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="border border-border bg-black/20 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-accent-cyan"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-pink">
                  Software Engineer
                </p>
                <h1 className="max-w-xl font-display text-[clamp(2.7rem,10vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.05em]">
                  Md. Musfique Billah
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-7 text-muted md:text-base">
                  Musfique. Also known as mush, profGajor, and gajor. Building digital experiences where engineering, visual language, motion, and systems thinking work together.
                </p>
                <p className="mt-6 max-w-xl font-display text-[clamp(1.15rem,3vw,2.1rem)] font-medium leading-tight text-foreground">
                  Known for{" "}
                  <KeywordStack words={keywords} />
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#links"
                    className="inline-flex items-center gap-2 border border-button bg-button px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
                  >
                    <BriefcaseBusiness className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:hello@example.com"
                    className="inline-flex items-center gap-2 border border-border bg-transparent px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-foreground"
                  >
                    <Mail className="h-4 w-4" />
                    Gmail
                  </a>
                  <Link
                    href="/docs"
                    className="inline-flex items-center gap-2 border border-border bg-transparent px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan"
                  >
                    <BadgeInfo className="h-4 w-4" />
                    Docs
                  </Link>
                </div>
              </div>

              <div className="relative order-1 flex min-h-[52svh] items-end justify-end p-0 lg:order-2 lg:min-h-full">
                <div
                  data-gsap="parallax"
                  className="relative h-full min-h-[52svh] w-full border-b border-border lg:border-b-0"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,218,220,0.16),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(0,0,0,0.18)),linear-gradient(140deg,#585858_0%,#323232_40%,#1e1e1e_100%)]" />
                  <div className="absolute inset-0 opacity-18 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:33.33%_33.33%]" />
                  <div className="absolute left-4 top-4 border border-border bg-black/25 px-4 py-3 text-xs uppercase tracking-[0.28em] text-foreground md:left-8 md:top-8">
                    Identity / Engineer / Designer
                  </div>
                  <div className="absolute right-4 top-4 border border-border bg-accent-cyan/10 px-4 py-3 text-xs uppercase tracking-[0.24em] text-accent-cyan md:right-8 md:top-8">
                    Musfique
                  </div>
                  <div className="absolute bottom-4 left-4 grid w-[calc(100%-2rem)] grid-cols-2 gap-3 md:bottom-8 md:left-8 md:w-auto">
                    {["mush", "profGajor", "gajor", "Surname"].map((label) => (
                      <div
                        key={label}
                        className="border border-border bg-black/25 px-4 py-4 text-xs uppercase tracking-[0.24em] text-accent-pink"
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Section>
        </section>

        <Section id="works" className="mb-12 mt-12 lg:mb-20 lg:mt-20">
          <div className="mb-8 max-w-3xl" data-gsap="panel">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">
              Selected work
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.92] tracking-[-0.04em]">
              Square cards, strong tags, and a layout that can grow into real case studies.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredWorks.map((work) => (
              <article
                key={work.title}
                data-gsap="panel"
                className="border border-border bg-surface p-5 md:p-6"
              >
                <Link href={work.href} className="group block">
                  <div className="mb-5 aspect-square border border-border bg-[linear-gradient(135deg,rgba(168,218,220,0.12),transparent_45%),linear-gradient(180deg,#3a3a3a_0%,#2f2f2f_100%)] p-4 transition-transform duration-300 group-hover:scale-[1.01]">
                    <div className="grid h-full grid-cols-2 gap-3">
                      <div className="border border-border bg-black/15" />
                      <div className="border border-border bg-accent-pink/10" />
                      <div className="border border-border bg-accent-cyan/10" />
                      <div className="border border-border bg-black/20" />
                    </div>
                  </div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-[1.6rem] font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent-cyan">
                    {work.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{work.note}</p>
                </Link>
              </article>
            ))}
          </div>
        </Section>

        <Section id="profile" className="mb-12 lg:mb-20">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)]">
            <div className="grid gap-4">
              <article data-gsap="panel" className="border border-border bg-surface p-6 md:p-8">
                <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-pink">
                  Short bio
                </p>
                <p className="max-w-3xl text-base leading-8 text-foreground md:text-lg">
                  Software engineer with a design-forward approach to systems, interfaces, motion, and digital storytelling. Comfortable moving between code, visual direction, workflow planning, and product execution.
                </p>
              </article>

              <div className="grid gap-4 md:grid-cols-3">
                {experienceCards.map((item) => (
                  <article key={item} data-gsap="panel" className="border border-border bg-surface p-5">
                    <p className="text-sm leading-7 text-muted">{item}</p>
                  </article>
                ))}
              </div>

              <article
                data-gsap="panel"
                className="border border-border bg-surface p-6 md:p-8"
              >
                <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                  Known for
                </p>
                <div className="flex flex-wrap gap-3">
                  {knownFor.map((item) => (
                    <span
                      key={item}
                      className="border border-border bg-black/15 px-3 py-2 text-sm text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </div>

            <div data-gsap="panel" className="grid gap-4">
              <ProfileScene />
              <article className="border border-border bg-surface p-5">
                <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-pink">
                  Pronunciation
                </p>
                <p className="text-base leading-7 text-muted">
                  Surname: Musfique (Mu- ush - fiq(k))
                </p>
              </article>
            </div>
          </div>
        </Section>

        <Section id="studies" className="mb-12 lg:mb-20">
          <div className="grid gap-4 lg:grid-cols-2">
            <article
              data-gsap="panel"
              className="border border-border bg-surface p-6 md:p-8"
            >
              <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                Professional background
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[0.94] tracking-[-0.04em]">
                Work experiences, consulting direction, and delivery thinking can live here next.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted md:text-base">
                The current structure is ready for real experience timelines, role descriptions, client outcomes, and references without reworking the layout system.
              </p>
            </article>

            <article
              data-gsap="panel"
              className="border border-border bg-surface p-6 md:p-8"
            >
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-pink">
                Hobbies & interests
              </p>
              <div className="flex flex-wrap gap-3">
                {interests.map((item) => (
                  <span key={item} className="border border-border px-3 py-2 text-sm text-muted">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]">
            <article
              data-gsap="panel"
              className="border border-border bg-surface p-6 md:p-8"
            >
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                Case studies
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                {featuredWorks.map((study) => (
                  <div key={study.title} className="border border-border p-4">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                      {study.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article
              data-gsap="panel"
              className="border border-border bg-surface p-6 md:p-8"
            >
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-accent-pink">
                References
              </p>
              <div className="space-y-4 text-sm leading-7 text-muted">
                {references.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </article>
          </div>
        </Section>

        <Section id="links" className="mb-12 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:mb-20 lg:pb-20">
          <article
            data-gsap="panel"
            className="border border-border bg-surface p-6 md:p-8"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)]">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                  Links
                </p>
                <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[0.94] tracking-[-0.04em]">
                  Social presence, outreach, and CTA space are already mapped.
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        data-mobile-brand-pop="true"
                        className="group border border-border bg-black/10 px-4 py-4 text-sm text-muted transition-[border-color,background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-black/18"
                        style={
                          {
                            "--brand-color": item.color,
                            "--brand-rgb": item.rgb,
                          } as CSSProperties
                        }
                      >
                        <div className="flex items-start gap-3">
                          <span
                            data-brand-icon
                            className="mt-0.5 text-muted transition-colors duration-300 group-hover:text-[var(--brand-color)]"
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span
                              data-brand-title
                              className="block font-medium text-foreground transition-colors duration-300 group-hover:text-[var(--brand-color)]"
                            >
                              {item.label}
                            </span>
                            <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-muted">
                              {item.note}
                            </span>
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4">
                <a
                  href="#"
                  data-mobile-brand-pop="true"
                  className="inline-flex items-center justify-center gap-2 border border-button bg-button px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]"
                  style={
                    {
                      "--brand-color": "#0A66C2",
                      "--brand-rgb": "10, 102, 194",
                    } as CSSProperties
                  }
                >
                  <BriefcaseBusiness data-brand-icon className="h-4 w-4" />
                  <span data-brand-title>LinkedIn</span>
                </a>
                <a
                  href="mailto:hello@example.com"
                  data-mobile-brand-pop="true"
                  className="inline-flex items-center justify-center gap-2 border border-border px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-foreground"
                  style={
                    {
                      "--brand-color": "#FFC1CC",
                      "--brand-rgb": "255, 193, 204",
                    } as CSSProperties
                  }
                >
                  <Mail data-brand-icon className="h-4 w-4" />
                  <span data-brand-title>Gmail</span>
                </a>
                <Link
                  href="/docs"
                  data-mobile-brand-pop="true"
                  className="inline-flex items-center justify-center gap-2 border border-border px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan"
                  style={
                    {
                      "--brand-color": "#A8DADC",
                      "--brand-rgb": "168, 218, 220",
                    } as CSSProperties
                  }
                >
                  <MonitorPlay data-brand-icon className="h-4 w-4" />
                  <span data-brand-title>Documentation</span>
                </Link>
              </div>
            </div>
          </article>
        </Section>
      </main>
    </PortfolioShell>
  );
}
