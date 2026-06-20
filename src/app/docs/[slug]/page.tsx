import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { DocsPageShell } from "@/components/docs/docs-page-shell";
import { mdxComponents } from "@/components/docs/mdx-components";
import { getAllDocs, getDocBySlug, getDocsNavigation } from "@/lib/docs";

type DocPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const docs = await getAllDocs();
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Document not found",
    };
  }

  return {
    title: `${doc.title} | Documentation`,
    description: doc.description,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const { content } = await compileMDX({
    source: doc.source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  const { docs, previous, next } = await getDocsNavigation(slug);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <DocsPageShell docs={docs} currentSlug={slug} segments={doc.segments}>
        <article className="border border-border bg-surface p-6 md:p-8">
          <header className="border-b border-border pb-6">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-accent-cyan">
              {doc.category ?? "Documentation"}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold tracking-[-0.05em]">
              {doc.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{doc.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {doc.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-8">
            {content}
          </div>

          <footer className="mt-12 grid gap-4 border-t border-border pt-6 md:grid-cols-2">
            <div className="border border-border p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.22em] text-accent-pink">Previous</p>
              {previous ? (
                <Link href={`/docs/${previous.slug}`} className="text-foreground">
                  {previous.title}
                </Link>
              ) : (
                <span className="text-muted">Start of the collection</span>
              )}
            </div>
            <div className="border border-border p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.22em] text-accent-cyan">Next</p>
              {next ? (
                <Link href={`/docs/${next.slug}`} className="text-foreground">
                  {next.title}
                </Link>
              ) : (
                <span className="text-muted">End of the collection</span>
              )}
            </div>
          </footer>
        </article>
      </DocsPageShell>
    </main>
  );
}
