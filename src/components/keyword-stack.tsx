"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type KeywordStackProps = {
  words: string[];
};

export function KeywordStack({ words }: KeywordStackProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const items = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!wrapperRef.current || items.length === 0) {
      return;
    }

    gsap.set(wrapperRef.current, { height: items[0].offsetHeight });
    gsap.set(items, { yPercent: 100, opacity: 0 });
    gsap.set(items[0], { yPercent: 0, opacity: 1 });

    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });

    items.forEach((item, index) => {
      const next = items[(index + 1) % items.length];

      timeline
        .to(item, {
          yPercent: -110,
          opacity: 0,
          duration: 0.55,
          ease: "power3.inOut",
          delay: index === 0 ? 1 : 0.9,
        })
        .fromTo(
          next,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.inOut" },
          "<",
        );
    });

    return () => {
      timeline.kill();
    };
  }, [words]);

  return (
    <span ref={wrapperRef} className="relative inline-flex overflow-hidden align-top">
      {words.map((word, index) => (
        <span
          key={word}
          ref={(node) => {
            wordRefs.current[index] = node;
          }}
          className="absolute left-0 top-0 whitespace-nowrap text-accent-cyan"
        >
          {word}
        </span>
      ))}
      <span className="invisible whitespace-nowrap">{words[0]}</span>
    </span>
  );
}
