"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BellRing,
  Cloud,
  Database,
  Layers3,
  Server,
  Wind,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type StackItem = {
  id: string;
  icon: LucideIcon;
  prompt: string;
  output: string[];
  tint: string;
  rgb: string;
  position: string;
};

const stackItems: StackItem[] = [
  {
    id: "next",
    icon: Layers3,
    prompt: "boot/runtime --surface storefront admin api metadata",
    output: [
      "One application boundary for customer-facing flows and operator tooling.",
      "SSR where delivery matters. Interactivity where behavior needs it.",
    ],
    tint: "#FFC1CC",
    rgb: "255, 193, 204",
    position: "left-[8%] top-[14%] md:left-[10%] md:top-[12%]",
  },
  {
    id: "react",
    icon: Atom,
    prompt: "hydrate/ui --cart filters dashboard motion",
    output: [
      "Interface state stays flexible during solo iteration.",
      "Complex interactions remain composable instead of fragmented.",
    ],
    tint: "#A8DADC",
    rgb: "168, 218, 220",
    position: "left-[58%] top-[8%] md:left-[54%] md:top-[10%]",
  },
  {
    id: "tailwind",
    icon: Wind,
    prompt: "compose/style --systems speed consistency",
    output: [
      "Rapid visual iteration without building a heavy CSS architecture first.",
      "Themed surfaces stay coherent across storefront and admin.",
    ],
    tint: "#B39CD0",
    rgb: "179, 156, 208",
    position: "right-[10%] top-[24%] md:right-[10%] md:top-[20%]",
  },
  {
    id: "prisma",
    icon: Database,
    prompt: "model/data --orders variants customers media",
    output: [
      "Relational integrity matters because the business logic is real.",
      "Orders and variants behave like records, not loose client objects.",
    ],
    tint: "#FFC1CC",
    rgb: "255, 193, 204",
    position: "left-[18%] top-[48%] md:left-[20%] md:top-[44%]",
  },
  {
    id: "r2",
    icon: Cloud,
    prompt: "serve/media --sharp r2 webp immutable-cache",
    output: [
      "Product imagery becomes a trust surface, not just uploaded files.",
      "Responsive variants are processed and shipped with intent.",
    ],
    tint: "#A8DADC",
    rgb: "168, 218, 220",
    position: "right-[18%] top-[52%] md:right-[18%] md:top-[48%]",
  },
  {
    id: "server",
    icon: Server,
    prompt: "deploy/live --vps nginx pm2",
    output: [
      "Production ownership replaces the comfort of a portfolio-only demo.",
      "The build runs where real control and operational responsibility matter.",
    ],
    tint: "#B39CD0",
    rgb: "179, 156, 208",
    position: "left-[10%] bottom-[12%] md:left-[14%] md:bottom-[12%]",
  },
  {
    id: "push",
    icon: BellRing,
    prompt: "notify/operator --real-time awareness",
    output: [
      "Orders do not wait in email silence.",
      "The operator sees what happened when the business actually needs to react.",
    ],
    tint: "#FFC1CC",
    rgb: "255, 193, 204",
    position: "right-[8%] bottom-[16%] md:right-[12%] md:bottom-[14%]",
  },
];

function TerminalOutput({ item }: { item: StackItem }) {
  const [typedLines, setTypedLines] = useState<string[]>(item.output.map(() => ""));

  useEffect(() => {
    const resetTween = gsap.delayedCall(0, () => {
      setTypedLines(item.output.map(() => ""));
    });

    const lineTweens = item.output.map((line, lineIndex) => {
      const state = { length: 0 };

      return gsap.to(state, {
        length: line.length,
        duration: 0.55,
        delay: lineIndex * 0.18,
        ease: "none",
        onUpdate: () => {
          setTypedLines((current) => {
            const next = [...current];
            next[lineIndex] = line.slice(0, Math.floor(state.length));
            return next;
          });
        },
      });
    });

    return () => {
      resetTween.kill();
      lineTweens.forEach((tween) => tween.kill());
    };
  }, [item]);

  return (
    <div className="mt-5 space-y-4 text-sm leading-7">
      <div className="text-accent-cyan">
        <span className="text-accent-pink">$</span> {item.prompt}
      </div>
      {typedLines.map((line, index) => (
        <p key={`${item.id}-${index}`} className="min-h-[1.75rem] text-[#d5ddd9]">
          {">"} {line}
          {line.length < item.output[index].length ? (
            <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent-cyan" />
          ) : null}
        </p>
      ))}
    </div>
  );
}

export function StackCommandDeck() {
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopIconRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobileIconRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: `${((index * 17) % 100).toFixed(2)}%`,
        top: `${((index * 31) % 100).toFixed(2)}%`,
        size: 2 + (index % 3),
        duration: 4 + (index % 5),
        delay: index * 0.08,
      })),
    [],
  );

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      stackItems.forEach((_, index) => {
        const step = stepRefs.current[index];
        const desktopIcon = desktopIconRefs.current[index];
        const mobileIcon = mobileIconRefs.current[index];

        if (!step) {
          return;
        }

        if (desktopIcon) {
          const directionX = index % 2 === 0 ? -88 : 88;
          const directionY = index % 3 === 0 ? 64 : -64;

          gsap.fromTo(
            desktopIcon,
            {
              opacity: 0,
              x: directionX,
              y: directionY,
              scale: 0.58,
              rotate: index % 2 === 0 ? -12 : 12,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: step,
                start: "top 80%",
                end: "top 42%",
                scrub: 0.45,
              },
            },
          );
        }

        if (mobileIcon) {
          gsap.fromTo(
            mobileIcon,
            {
              opacity: 0,
              y: -60,
              scale: 0.5,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: step,
                start: "top 82%",
                end: "top 46%",
                scrub: 0.4,
              },
            },
          );
        }

        ScrollTrigger.create({
          trigger: step,
          start: "top center",
          end: "bottom center",
          onEnter: () => {
            if (activeIndexRef.current !== index) {
              activeIndexRef.current = index;
              setActiveIndex(index);
            }
          },
          onEnterBack: () => {
            if (activeIndexRef.current !== index) {
              activeIndexRef.current = index;
              setActiveIndex(index);
            }
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const activeItem = stackItems[activeIndex];
  const desktopPositions = [
    "right-[8%] top-[12%]",
    "right-[26%] top-[8%]",
    "right-[6%] top-[30%]",
    "right-[30%] top-[44%]",
    "right-[10%] top-[56%]",
    "right-[28%] bottom-[20%]",
    "right-[8%] bottom-[10%]",
  ];
  const mobilePositions = [
    { left: "20%", top: "18%" },
    { left: "68%", top: "12%" },
    { left: "82%", top: "28%" },
    { left: "30%", top: "38%" },
    { left: "74%", top: "48%" },
    { left: "22%", top: "58%" },
    { left: "60%", top: "66%" },
  ];

  return (
    <div
      ref={rootRef}
      className="relative border border-border bg-[radial-gradient(circle_at_top_left,rgba(168,218,220,0.10),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,193,204,0.10),transparent_24%),linear-gradient(180deg,#232323_0%,#191919_100%)]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:4.5rem_4.5rem]" />

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="absolute rounded-full bg-white/30"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `stack-particle-float ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl items-center px-4 py-5 md:px-6 md:py-8 lg:grid-cols-[minmax(22rem,0.44fr)_minmax(0,1fr)] lg:gap-10 xl:px-8">
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="absolute inset-0 flex items-center justify-end pr-[6%]">
              <div className="h-[44svh] w-[44svh] rounded-full border border-white/8 bg-[radial-gradient(circle_at_center,rgba(179,156,208,0.10),transparent_60%)] blur-3xl md:h-[50svh] md:w-[50svh] lg:h-[58svh] lg:w-[58svh]" />
            </div>

            {stackItems.map((item, index) => {
              const Icon = item.icon;
              const active = index === activeIndex;

              return (
                <div
                  key={item.id}
                  ref={(node) => {
                    desktopIconRefs.current[index] = node;
                  }}
                  className={`absolute ${desktopPositions[index]}`}
                >
                  <div
                    className={`relative flex h-20 w-20 items-center justify-center border bg-black/32 backdrop-blur-sm transition-all duration-500 lg:h-22 lg:w-22 ${
                      active ? "border-transparent" : "border-border"
                    }`}
                    style={
                      active
                        ? {
                            borderColor: item.tint,
                            boxShadow: `0 0 40px rgba(${item.rgb}, 0.28)`,
                            backgroundColor: `rgba(${item.rgb}, 0.14)`,
                          }
                      : undefined
                    }
                  >
                    <Icon
                      className="h-8 w-8 transition-colors duration-300 lg:h-9 lg:w-9"
                      style={{ color: active ? item.tint : "#e4e4e4" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 lg:hidden">
            <div className="relative mx-auto h-[58svh] w-full max-w-[24rem]">
              {stackItems.map((item, index) => {
                const Icon = item.icon;
                const active = index === activeIndex;

                return (
                  <div
                    key={item.id}
                    ref={(node) => {
                      mobileIconRefs.current[index] = node;
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={mobilePositions[index]}
                  >
                    <div
                      className="relative flex h-11 w-11 items-center justify-center rounded-full border bg-black/48 backdrop-blur-sm transition-all duration-500"
                      style={
                        active
                          ? {
                              borderColor: item.tint,
                              boxShadow: `0 0 30px rgba(${item.rgb}, 0.3)`,
                              backgroundColor: `rgba(${item.rgb}, 0.16)`,
                            }
                          : {
                              borderColor: "rgba(228,228,228,0.14)",
                            }
                      }
                    >
                      <Icon
                        className="h-4.5 w-4.5 transition-colors duration-300"
                        style={{ color: active ? item.tint : "#d8d8d8" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-20 mt-auto w-full max-w-none pb-5 md:pb-8 lg:max-w-[19rem] lg:pb-0">
            <div className="overflow-hidden border border-border bg-[#141414]/96 shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
                  system://stack-runtime
                </span>
              </div>

              <div className="relative px-4 py-5 font-mono md:px-5 md:py-6">
                <div className="absolute inset-0 opacity-18 [background-image:linear-gradient(transparent_0,rgba(255,255,255,0.03)_50%,transparent_100%)] [background-size:100%_6px]" />
                <div className="relative">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-accent-pink">
                    Stack runtime / icon field
                  </p>

                  <TerminalOutput item={activeItem} />

                  <div className="mt-8 flex gap-2 overflow-x-auto lg:grid lg:gap-3">
                    {stackItems.map((item, index) => (
                      <div
                        key={item.id}
                        className="flex min-w-0 flex-none items-center gap-3 border border-white/8 bg-black/18 px-3 py-3 transition-colors duration-300 lg:flex-auto"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full transition-all duration-300"
                          style={{
                            backgroundColor: index === activeIndex ? item.tint : "rgba(255,255,255,0.22)",
                            boxShadow:
                              index === activeIndex
                                ? `0 0 18px rgba(${item.rgb}, 0.5)`
                                : "0 0 0 rgba(0,0,0,0)",
                          }}
                        />
                        <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-muted lg:inline">
                          node_{String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative z-20">
        <div className="h-[70svh]" aria-hidden="true" />
        {stackItems.map((item, index) => (
          <div
            key={item.id}
            ref={(node) => {
              stepRefs.current[index] = node;
            }}
            className="h-[62svh] md:h-[54svh] lg:h-[58svh]"
            aria-hidden="true"
          />
        ))}
        <div className="h-[26svh]" aria-hidden="true" />
      </div>
    </div>
  );
}
