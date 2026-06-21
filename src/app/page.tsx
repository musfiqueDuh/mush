import { PortfolioShell } from "@/components/portfolio-shell";
import { LandingNavbar } from "@/components/landing-navbar";

const navItems = [
  { href: "#hero", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

const heroImageUrl =
  "https://unsplash.com/photos/_wtAT1H7O9g/download?force=true&w=1800";

export default function HomePage() {
  return (
    <PortfolioShell>
      <LandingNavbar items={navItems} />
      <main className="bg-background" aria-label="Homepage placeholder">
        <section
          id="hero"
          className="relative flex min-h-[100svh] items-start overflow-hidden px-4 pb-[10svh] pt-[2.5svh] md:items-center md:px-8 md:pb-12 md:pt-0 lg:items-start lg:px-12 lg:pt-[3.2svh]"
        >
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageUrl}
              alt="Hero background atmosphere"
              className="h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_24%,rgba(168,218,220,0.18),transparent_22%),radial-gradient(circle_at_78%_20%,rgba(255,193,204,0.14),transparent_20%),linear-gradient(180deg,rgba(44,44,44,0.5)_0%,rgba(39,39,39,0.88)_52%,rgba(39,39,39,0.98)_100%)]" />
          </div>
          <div className="relative mx-auto flex w-full max-w-[100rem] items-center justify-center lg:max-w-none">
            <div className="absolute left-[10%] top-[18%] hidden h-36 w-36 rounded-full bg-accent-cyan/14 blur-3xl lg:block" />
            <div className="absolute right-[8%] top-[12%] h-40 w-40 rounded-full bg-accent-pink/14 blur-3xl md:h-52 md:w-52" />
            <div className="absolute bottom-[10%] left-[18%] h-32 w-32 rounded-full bg-white/8 blur-3xl md:h-44 md:w-44" />

            <div className="relative h-[calc(100svh-1.5rem)] w-full max-w-[min(94vw,30rem)] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.34)] md:h-[calc(100svh-3rem)] md:max-w-[min(88vw,38rem)] md:rounded-[2rem] md:border md:border-white/12 md:bg-[rgba(255,255,255,0.04)] md:p-3 md:backdrop-blur-sm lg:h-[calc(100svh-4.5rem)] lg:max-w-none lg:rounded-[2.4rem]">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] md:rounded-[1.6rem] lg:rounded-[2rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImageUrl}
                  alt="Rounded square hero image"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.2)_100%)]" />
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="px-4 py-10 md:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl border border-border bg-surface p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-accent-cyan">Work Placeholder</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
              Reserved for the next landing page section set. Keeping this simple for now so the
              navbar can be evaluated without the rest of the homepage getting in the way.
            </p>
          </div>
        </section>

        <section id="approach" className="px-4 py-10 md:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl border border-border bg-surface p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-accent-pink">Approach Placeholder</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
              The next step can be defining the page architecture separately for desktop and mobile,
              using the exact breakpoint pattern we extracted from the ecommerce template.
            </p>
          </div>
        </section>

        <section id="contact" className="px-4 py-10 pb-24 md:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl border border-border bg-surface p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-accent-cyan">Contact Placeholder</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
              CTA and footer architecture can land here once you approve the navigation direction.
            </p>
          </div>
        </section>
      </main>
    </PortfolioShell>
  );
}
