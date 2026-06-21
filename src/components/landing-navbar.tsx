"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

type NavItem = {
  href: string;
  label: string;
};

type LandingNavbarProps = {
  items: NavItem[];
};

export function LandingNavbar({ items }: LandingNavbarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isDrawerOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-4 z-[80] hidden justify-center px-6 lg:flex">
        <motion.nav
          initial={{ width: 220 }}
          animate={{ width: "min(980px, calc(100vw - 96px))" }}
          transition={{ delay: 0.7, duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-full border border-white/12 bg-[rgba(21,21,21,0.72)] shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-2xl"
        >
          <div className="relative flex items-center justify-between gap-8 px-3 py-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.85, duration: 0.35 }}
            >
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-accent-cyan/20 bg-white/6 px-5 py-3 font-display text-sm tracking-[0.22em] text-foreground transition-colors hover:border-accent-cyan/45 hover:text-accent-cyan"
              >
                MUSH
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.35 }}
              className="flex items-center gap-2"
            >
              {items.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.62 + index * 0.08, duration: 0.35 }}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-all duration-300 hover:bg-white/8 hover:text-foreground"
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 1.62, duration: 0.22 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-button bg-button px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1d1d1d]">
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </motion.div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.48, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-button bg-button px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1d1d1d] transition-transform duration-300 hover:scale-[1.02]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.nav>
      </div>

      <div className="fixed inset-x-0 top-[calc(2.5svh+1rem)] z-[50] px-4 lg:hidden">
        <motion.div
          initial={{ width: 64 }}
          animate={{ width: "min(calc(100vw - 40px), 24rem)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex items-center justify-between overflow-hidden rounded-full border border-white/8 bg-[rgba(18,18,18,0.3)] px-2.5 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.16)] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.28 }}
            className="flex w-full items-center justify-between gap-3"
          >
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-white/8 bg-white/6 px-3 py-2 font-display text-[10px] tracking-[0.2em] text-white/88"
            >
              MUSH
            </Link>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/6 text-white/88 transition-colors hover:border-accent-cyan/25 hover:text-accent-cyan"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isDrawerOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation backdrop"
              onClick={() => setIsDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[89] bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
              className="fixed right-0 top-0 z-[90] flex h-full w-[min(28rem,100vw)] flex-col border-l border-white/10 bg-[linear-gradient(180deg,#1f1f1f_0%,#171717_100%)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="font-display text-2xl tracking-[-0.04em] text-foreground">Mush</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted">
                    New landing navigation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-foreground"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-2">
                {items.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsDrawerOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.28 }}
                    className="px-1 py-3 font-display text-[clamp(2.2rem,8vw,4.5rem)] leading-[0.92] tracking-[-0.05em] text-foreground transition-colors duration-300 hover:text-accent-cyan"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <a
                href="#contact"
                onClick={() => setIsDrawerOpen(false)}
                className="mt-8 inline-flex items-center gap-2 px-1 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-pink"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
