"use client";

import { useEffect, useState } from "react";

type NavItem = {
  href: string;
  label: string;
};

type SectionNavProps = {
  items: NavItem[];
};

export function SectionNav({ items }: SectionNavProps) {
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => {
        const id = item.href.replace("#", "");
        return document.getElementById(id);
      })
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) {
      return;
    }

    const visibleSections = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.target.id) {
            return;
          }

          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        const nextActiveId = items
          .map((item) => item.href.replace("#", ""))
          .filter((id) => visibleSections.has(id))
          .sort((left, right) => {
            return (visibleSections.get(right) ?? 0) - (visibleSections.get(left) ?? 0);
          })[0];

        if (nextActiveId) {
          setActiveHref(`#${nextActiveId}`);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <>
      <nav className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col gap-3 border border-border bg-surface px-3 py-4 backdrop-blur">
          {items.map((item) => {
            const active = item.href === activeHref;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={`writing-mode-vertical rotate-180 border px-2 py-3 text-[11px] uppercase tracking-[0.24em] transition-all duration-300 ${
                  active
                    ? "border-accent-cyan/45 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_24px_rgba(168,218,220,0.22)]"
                    : "border-transparent text-muted hover:border-border hover:text-foreground"
                }`}
                style={{ writingMode: "vertical-rl" }}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      <nav className="fixed right-3 bottom-3 left-3 z-50 border border-border bg-surface px-3 py-3 backdrop-blur lg:hidden">
        <div className="grid grid-cols-5 gap-2 text-center text-[10px] uppercase tracking-[0.2em]">
          {items.map((item) => {
            const active = item.href === activeHref;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={`border px-1 py-2 transition-all duration-300 ${
                  active
                    ? "border-accent-cyan/45 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_18px_rgba(168,218,220,0.18)]"
                    : "border-transparent text-muted"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
