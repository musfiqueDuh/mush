import Link from "next/link";
import type { Metadata } from "next";
import { DocsPageShell } from "@/components/docs/docs-page-shell";
import { getAllDocs, getGroupedDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Browse MDX documentation with rich media support.",
};

export default async function DocsIndexPage() {
  const docs = await getAllDocs();
  const groups = getGroupedDocs(docs);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <DocsPageShell docs={docs}>
        <section className="border border-border bg-surface p-6 md:p-8">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">
            Documentation
          </p>
          <h1 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold tracking-[-0.05em]">
            MDX-first documentation with segments, media, and readable structure.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
            Documents are loaded from a local folder, split into sections from headings, and rendered with support for links, images, embedded video, and custom content blocks.
          </p>
        </section>

        <section className="mt-6 grid gap-4">
          {groups.map((group) => {
            const masterDoc = group.docs[0];
            const hasChildren = group.docs.length > 1;

            return (
              <article key={group.key} className="border border-border bg-surface">
                <div className="border-b border-border px-5 py-5 md:px-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-accent-pink">
                    {masterDoc.category ?? "General"}
                  </p>
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                      <h2 className="font-display text-3xl font-semibold tracking-[-0.04em]">
                        {group.label}
                      </h2>
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                        {hasChildren
                          ? `${group.docs.length} related MDX documents grouped under one master tab in the docs navigator.`
                          : masterDoc.description}
                      </p>
                    </div>
                    <Link href={`/docs/${masterDoc.slug}`} className="text-sm text-accent-cyan">
                      Open master tab
                    </Link>
                  </div>
                </div>

                <div className="grid gap-px bg-border md:grid-cols-2">
                  {group.docs.map((doc, index) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="bg-surface px-5 py-4 transition-colors hover:bg-black/12 md:px-6"
                    >
                      <p className="text-sm font-semibold text-foreground">{doc.title}</p>
                      <p className="mt-2 text-sm leading-7 text-muted">{doc.description}</p>
                      <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
                        <span>{hasChildren ? (index === 0 ? "Master tab" : "Child tab") : "Document"}</span>
                        <span>{doc.segments.length} segments</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      </DocsPageShell>
    </main>
  );
}
