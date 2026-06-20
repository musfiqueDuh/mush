"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type PortfolioShellProps = {
  children: ReactNode;
};

export function PortfolioShell({ children }: PortfolioShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.22,
  });
  const progressOpacity = useTransform(scrollYProgress, [0, 0.04], [0, 1]);

  useEffect(() => {
    const root = rootRef.current;
    const mm = gsap.matchMedia();

    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-gsap='panel']").forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap='parallax']").forEach((item) => {
        gsap.to(item, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-mobile-brand-pop]")
          .forEach((item) => {
            const brandColor =
              item.style.getPropertyValue("--brand-color").trim() || "#A8DADC";
            const brandRgb =
              item.style.getPropertyValue("--brand-rgb").trim() || "168, 218, 220";
            const icon = item.querySelector<HTMLElement>("[data-brand-icon]");
            const title = item.querySelector<HTMLElement>("[data-brand-title]");

            gsap.fromTo(
              item,
              {
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                borderColor: "rgba(228, 228, 228, 0.12)",
                boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
              },
              {
                backgroundColor: `rgba(${brandRgb}, 0.14)`,
                borderColor: `rgba(${brandRgb}, 0.45)`,
                boxShadow: `0 18px 40px rgba(${brandRgb}, 0.14)`,
                ease: "none",
                scrollTrigger: {
                  trigger: item,
                  start: "top 88%",
                  end: "bottom 18%",
                  scrub: true,
                },
              },
            );

            if (icon) {
              gsap.fromTo(
                icon,
                { color: "rgba(188, 188, 188, 1)" },
                {
                  color: brandColor,
                  ease: "none",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 88%",
                    end: "bottom 18%",
                    scrub: true,
                  },
                },
              );
            }

            if (title) {
              gsap.fromTo(
                title,
                { color: "rgba(228, 228, 228, 1)" },
                {
                  color: brandColor,
                  ease: "none",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 88%",
                    end: "bottom 18%",
                    scrub: true,
                  },
                },
              );
            }
          });
      });
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <motion.div
        style={{ scaleX: progressX, opacity: progressOpacity }}
        className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-button"
      />
      {children}
    </div>
  );
}
