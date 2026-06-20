import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
} & HTMLAttributes<HTMLElement>;

export function Section({
  children,
  className = "",
  id,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      id={id}
      className={`mx-auto w-full max-w-[1440px] px-6 md:px-8 lg:px-10 xl:px-16 ${className}`.trim()}
    >
      {children}
    </section>
  );
}
