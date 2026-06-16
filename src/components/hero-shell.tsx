import type { ReactNode } from "react";

type HeroShellProps = {
  children: ReactNode;
  className?: string;
};

export function HeroShell({ children, className = "" }: HeroShellProps) {
  return (
    <section
      className={`relative min-h-[clamp(32rem,78svh,52rem)] overflow-hidden md:min-h-[clamp(36rem,82svh,60rem)] lg:min-h-[calc(100svh-2.5rem)] ${className}`.trim()}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col px-6 pt-[calc(5rem+env(safe-area-inset-top))] pb-[calc(7rem+env(safe-area-inset-bottom))] md:px-8 md:pt-24 md:pb-36">
        {children}
      </div>
    </section>
  );
}
