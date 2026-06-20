"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type LifecycleItem = [string, string];

type OrderLifecycleTimelineProps = {
  items: LifecycleItem[];
};

export function OrderLifecycleTimeline({ items }: OrderLifecycleTimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;

    if (!root || !line) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(line, { scaleY: 0, transformOrigin: "top center" });

      gsap.to(line, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          end: "bottom 28%",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-lifecycle-node]").forEach((node) => {
        const dot = node.querySelector<HTMLElement>("[data-lifecycle-dot]");
        const card = node.querySelector<HTMLElement>("[data-lifecycle-card]");

        if (!dot || !card) {
          return;
        }

        ScrollTrigger.create({
          trigger: node,
          start: "top 62%",
          end: "bottom 42%",
          onToggle: (self) => {
            gsap.to(dot, {
              scale: self.isActive ? 1.18 : 1,
              backgroundColor: self.isActive ? "#FFC1CC" : "#A8DADC",
              boxShadow: self.isActive
                ? "0 0 0 10px rgba(255,193,204,0.10)"
                : "0 0 0 0 rgba(255,193,204,0)",
              duration: 0.28,
              overwrite: true,
            });

            gsap.to(card, {
              borderColor: self.isActive ? "rgba(255,193,204,0.42)" : "rgba(228,228,228,0.12)",
              backgroundColor: self.isActive ? "rgba(255,193,204,0.06)" : "rgba(52,52,52,1)",
              y: self.isActive ? -4 : 0,
              duration: 0.28,
              overwrite: true,
            });
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [items]);

  return (
    <div ref={rootRef} className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-white/8 md:left-7" />
      <div ref={lineRef} className="absolute left-6 top-0 bottom-0 w-px bg-[linear-gradient(180deg,#a8dadc,#ffc1cc,#b39cd0)] md:left-7" />

      <div className="grid gap-4">
        {items.map(([title, proof], index) => (
          <div
            key={title}
            data-lifecycle-node
            className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4"
          >
            <div className="relative flex justify-center">
              <div
                data-lifecycle-dot
                className="relative z-10 mt-5 flex h-5 w-5 items-center justify-center rounded-full border border-background bg-accent-cyan"
              >
                <span className="absolute flex h-10 w-10 items-center justify-center text-[10px] font-semibold text-accent-cyan/85">
                  0{index + 1}
                </span>
              </div>
            </div>
            <div
              data-lifecycle-card
              className="border border-border bg-surface p-4 md:p-5"
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">{proof}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
