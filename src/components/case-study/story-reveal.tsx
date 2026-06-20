"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";

type StoryRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  style?: CSSProperties;
  ["data-case-panel"]?: string | boolean;
  ["data-case-parallax"]?: string | boolean;
};

export function StoryReveal({
  children,
  className = "",
  delay = 0,
  id,
  style,
  ...dataProps
}: StoryRevealProps) {
  return (
    <motion.div
      {...dataProps}
      id={id}
      style={style}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
