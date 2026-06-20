import Link from "next/link";

export type ProofLink = {
  href: string;
  label: string;
  note: string;
};

type ProofLinksProps = {
  links: ProofLink[];
};

export function ProofLinks({ links }: ProofLinksProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group border border-border bg-black/12 p-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-accent-cyan/45 hover:bg-black/18"
        >
          <p className="text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-accent-cyan">
            {link.label}
          </p>
          <p className="mt-2 text-sm leading-7 text-muted">{link.note}</p>
        </Link>
      ))}
    </div>
  );
}
