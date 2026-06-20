import Link from "next/link";
import { getGroupedDocs, type DocEntry } from "@/lib/docs";

type DocsSidebarProps = {
  docs: DocEntry[];
  currentSlug?: string;
};

export function DocsSidebar({ docs, currentSlug }: DocsSidebarProps) {
  const groups = getGroupedDocs(docs);

  return (
    <aside className="border border-border bg-surface p-4">
      <p className="mb-4 text-xs uppercase tracking-[0.24em] text-accent-cyan">Documents</p>
      <nav className="space-y-3">
        {groups.map((group) => {
          const hasChildren = group.docs.length > 1;
          const groupActive = group.docs.some((doc) => doc.slug === currentSlug);

          return (
            <div key={group.key} className="border border-border">
              <Link
                href={`/docs/${group.docs[0].slug}`}
                className={`block px-3 py-3 transition-colors ${
                  groupActive
                    ? "bg-accent-cyan/8 text-foreground"
                    : "text-foreground hover:bg-black/12"
                }`}
              >
                <span className="block text-sm font-medium">{group.label}</span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-muted">
                  {hasChildren ? `${group.docs.length} child documents` : group.docs[0].category ?? "Documentation"}
                </span>
              </Link>

              {hasChildren ? (
                <div className="border-t border-border bg-black/10 p-2">
                  <div className="space-y-2">
                    {group.docs.map((doc, index) => {
                      const active = doc.slug === currentSlug;

                      return (
                        <Link
                          key={doc.slug}
                          href={`/docs/${doc.slug}`}
                          className={`block border px-3 py-2.5 text-sm transition-colors ${
                            active
                              ? "border-accent-pink/45 bg-accent-pink/10 text-foreground"
                              : "border-border text-muted hover:text-foreground"
                          }`}
                        >
                          <span className="block">{doc.title}</span>
                          <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-muted">
                            Child {String(index + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
