import type { ReactNode } from "react";

type CalloutProps = {
  children: ReactNode;
  title?: string;
  tone?: "info" | "soft" | "accent";
};

const toneClasses = {
  info: "border-accent-cyan/40 bg-accent-cyan/8",
  soft: "border-border bg-black/10",
  accent: "border-button/50 bg-button/10",
};

export function Callout({
  children,
  title = "Note",
  tone = "info",
}: CalloutProps) {
  return (
    <aside className={`my-6 border px-4 py-4 ${toneClasses[tone]}`}>
      <p className="mb-2 text-xs uppercase tracking-[0.24em] text-accent-cyan">{title}</p>
      <div className="text-sm leading-7 text-foreground/90">{children}</div>
    </aside>
  );
}
