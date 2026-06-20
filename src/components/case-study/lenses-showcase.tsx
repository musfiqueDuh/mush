"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Lens = {
  id: string;
  title: string;
  body: string;
  cards: string[];
};

type LensesShowcaseProps = {
  lenses: Lens[];
};

export function LensesShowcase({ lenses }: LensesShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(lenses[0]?.id ?? "");

  const activeLens = useMemo(
    () => lenses.find((lens) => lens.id === activeId) ?? lenses[0],
    [activeId, lenses],
  );

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      lenses.forEach((lens) => {
        const selector = `[data-lens-panel="${lens.id}"]`;
        const panel = root.querySelector<HTMLElement>(selector);

        if (!panel) {
          return;
        }

        ScrollTrigger.create({
          trigger: panel,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveId(lens.id);
            }
          },
          onEnter: () => setActiveId(lens.id),
          onEnterBack: () => setActiveId(lens.id),
        });
      });
    }, root);

    return () => ctx.revert();
  }, [lenses]);

  function jumpToLens(id: string) {
    const panel = rootRef.current?.querySelector<HTMLElement>(`[data-lens-panel="${id}"]`);
    panel?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div
      ref={rootRef}
      className="grid gap-6 lg:grid-cols-[minmax(16rem,0.55fr)_minmax(0,1fr)] xl:gap-8"
    >
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-border bg-surface p-4 md:p-5">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-accent-pink">
            Active lens
          </p>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {lenses.map((lens) => {
              const active = lens.id === activeId;

              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => jumpToLens(lens.id)}
                  className={`relative overflow-hidden border px-4 py-3 text-left transition-colors ${
                    active
                      ? "border-accent-cyan/45 bg-accent-cyan/10 text-foreground"
                      : "border-border text-muted hover:text-foreground"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="active-lens-pill"
                      className="absolute inset-0 bg-[linear-gradient(90deg,rgba(168,218,220,0.12),transparent)]"
                    />
                  ) : null}
                  <span className="relative block text-[11px] uppercase tracking-[0.22em]">
                    {lens.id}
                  </span>
                  <span className="relative mt-1 block font-display text-xl tracking-[-0.03em]">
                    {lens.title}
                  </span>
                </button>
              );
            })}
          </div>

          {activeLens ? (
            <div className="mt-5 border border-border bg-black/12 p-4">
              <p className="text-sm leading-7 text-muted">{activeLens.body}</p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4">
        {lenses.map((lens, index) => {
          const active = lens.id === activeId;

          return (
            <motion.article
              key={lens.id}
              data-lens-panel={lens.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.7, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className={`border p-6 md:p-8 ${
                active
                  ? "border-accent-cyan/45 bg-[linear-gradient(180deg,rgba(168,218,220,0.08),rgba(0,0,0,0.08))]"
                  : "border-border bg-surface"
              }`}
            >
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-accent-cyan">
                Lens 0{index + 1}
              </p>
              <h3 className="max-w-2xl font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground">
                {lens.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{lens.body}</p>
              <div className="mt-6 grid gap-3">
                {lens.cards.map((card) => (
                  <div key={card} className="border border-border bg-black/14 p-4 text-sm leading-7 text-muted">
                    {card}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
