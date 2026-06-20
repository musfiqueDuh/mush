import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/docs/callout";
import { YouTubeEmbed } from "@/components/docs/youtube-embed";

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.04em] text-foreground">
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="mt-12 scroll-mt-24 border-t border-border pt-6 font-display text-3xl font-semibold tracking-[-0.04em] text-foreground"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="mt-8 scroll-mt-24 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mt-4 text-base leading-8 text-muted">{children}</p>,
  a: ({ children, href = "" }) => {
    const isInternal = href.startsWith("/");

    if (isInternal) {
      return (
        <Link href={href} className="text-accent-cyan underline decoration-accent-cyan/35 underline-offset-4">
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="text-accent-cyan underline decoration-accent-cyan/35 underline-offset-4"
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6 text-muted">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-muted">{children}</ol>,
  li: ({ children }) => <li className="pl-1 leading-7">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-accent-pink pl-4 text-base italic leading-8 text-foreground/90">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-none border border-border bg-black/25 px-1.5 py-0.5 text-sm text-accent-pink">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto border border-border bg-black/30 p-4 text-sm leading-7 text-foreground">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto border border-border">
      <table className="min-w-full border-collapse text-left text-sm text-muted">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border bg-white/3 px-4 py-3 font-semibold text-foreground">{children}</th>
  ),
  td: ({ children }) => <td className="border-b border-border px-4 py-3 align-top">{children}</td>,
  img: ({ src = "", alt = "" }) => (
    <span className="my-8 block border border-border bg-black/20 p-3">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={800}
        className="h-auto w-full"
      />
      {alt ? <span className="mt-3 block text-xs uppercase tracking-[0.2em] text-muted">{alt}</span> : null}
    </span>
  ),
  video: ({ children, ...props }) => (
    <video className="my-8 w-full border border-border bg-black/30" controls {...props}>
      {children}
    </video>
  ),
  Callout,
  YouTubeEmbed,
};
