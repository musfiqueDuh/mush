"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CaseStudyShellProps = {
  children: ReactNode;
};

export function CaseStudyShell({ children }: CaseStudyShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.24,
  });
  const progressOpacity = useTransform(scrollYProgress, [0, 0.035], [0, 1]);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-case-parallax]").forEach((item) => {
        gsap.to(item, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-case-panel]").forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-case-section]").forEach((section, index) => {
        if (index === 0) {
          return;
        }

        gsap.fromTo(
          section,
          {
            y: 72,
            opacity: 0.58,
            filter: "blur(10px)",
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              end: "top 42%",
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <motion.div
        style={{ scaleX: progressX, opacity: progressOpacity }}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-[linear-gradient(90deg,#ffc1cc,#a8dadc,#b39cd0)]"
      />
      {children}
    </div>
  );
}
