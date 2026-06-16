import type { ReactNode } from "react";

type ResponsiveCardRailProps = {
  children: ReactNode;
  className?: string;
};

export function ResponsiveCardRail({
  children,
  className = "",
}: ResponsiveCardRailProps) {
  return (
    <div
      className={`hide-scrollbar flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible ${className}`.trim()}
    >
      {children}
    </div>
  );
}
