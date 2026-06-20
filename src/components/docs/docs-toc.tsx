import type { DocSegment } from "@/lib/docs";

type DocsTocProps = {
  segments: DocSegment[];
};

export function DocsToc({ segments }: DocsTocProps) {
  if (segments.length === 0) {
    return null;
  }

  return (
    <aside className="border border-border bg-surface p-4">
      <p className="mb-4 text-xs uppercase tracking-[0.24em] text-accent-pink">On this page</p>
      <nav className="space-y-2">
        {segments.map((segment) => (
          <a
            key={segment.id}
            href={`#${segment.id}`}
            className={`block text-sm leading-6 text-muted hover:text-foreground ${
              segment.level === 3 ? "pl-4" : ""
            }`}
          >
            {segment.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
