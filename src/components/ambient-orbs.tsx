"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function AmbientOrbs() {
  const orbsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const activeOrbs = orbsRef.current.filter(Boolean) as HTMLDivElement[];
    const ctx = gsap.context(() => {
      activeOrbs.forEach((orb, index) => {
        gsap.to(orb, {
          y: index % 2 === 0 ? -24 : 20,
          x: index % 2 === 0 ? 18 : -16,
          duration: 6 + index,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[
        "left-[8%] top-[14%] h-36 w-36 bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.32),_transparent_72%)]",
        "right-[12%] top-[20%] h-52 w-52 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.22),_transparent_72%)]",
        "bottom-[16%] left-[16%] h-44 w-44 bg-[radial-gradient(circle_at_center,_rgba(217,119,6,0.22),_transparent_72%)]",
      ].map((className, index) => (
        <div
          key={className}
          ref={(node) => {
            orbsRef.current[index] = node;
          }}
          className={`absolute rounded-full blur-2xl ${className}`}
        />
      ))}
    </div>
  );
}
