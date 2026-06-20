import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type DocSegment = {
  id: string;
  title: string;
  level: 2 | 3;
  content: string;
};

export type DocFrontmatter = {
  title: string;
  description: string;
  category?: string;
  order?: number;
  tags?: string[];
  updatedAt?: string;
};

export type DocEntry = DocFrontmatter & {
  slug: string;
  source: string;
  segments: DocSegment[];
  groupKey: string;
  groupLabel: string;
};

export type DocGroup = {
  key: string;
  label: string;
  docs: DocEntry[];
};

const docsDirectory = path.join(process.cwd(), "content", "docs");

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractSegments(source: string) {
  const lines = source.split(/\r?\n/);
  const segments: DocSegment[] = [];
  let current: DocSegment | null = null;

  for (const line of lines) {
    const match = /^(##|###)\s+(.+)$/.exec(line.trim());

    if (match) {
      if (current) {
        current.content = current.content.trim();
        segments.push(current);
      }

      const level = match[1] === "##" ? 2 : 3;
      const title = match[2].trim();
      current = {
        id: slugify(title),
        title,
        level,
        content: "",
      };
      continue;
    }

    if (current) {
      current.content += `${line}\n`;
    }
  }

  if (current) {
    current.content = current.content.trim();
    segments.push(current);
  }

  return segments;
}

function sortDocs(a: DocEntry, b: DocEntry) {
  const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.order ?? Number.MAX_SAFE_INTEGER;

  if (orderA !== orderB) {
    return orderA - orderB;
  }

  return a.title.localeCompare(b.title);
}

function deriveGroupKey(slug: string) {
  return slug.split("-")[0] ?? slug;
}

function toGroupLabel(groupKey: string) {
  return groupKey
    .split(/[-_]/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getGroupedDocs(docs: DocEntry[]) {
  const grouped = new Map<string, DocEntry[]>();

  for (const doc of docs) {
    const existing = grouped.get(doc.groupKey) ?? [];
    existing.push(doc);
    grouped.set(doc.groupKey, existing);
  }

  return [...grouped.entries()]
    .map(([key, groupDocs]) => ({
      key,
      label: groupDocs[0]?.groupLabel ?? toGroupLabel(key),
      docs: groupDocs.sort(sortDocs),
    }))
    .sort((a, b) => {
      const firstA = a.docs[0];
      const firstB = b.docs[0];

      if (!firstA || !firstB) {
        return 0;
      }

      return sortDocs(firstA, firstB);
    });
}

export async function getAllDocs() {
  const files = await fs.readdir(docsDirectory);
  const docs = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const fullPath = path.join(docsDirectory, file);
        const raw = await fs.readFile(fullPath, "utf8");
        const { data, content } = matter(raw);
        const frontmatter = data as Partial<DocFrontmatter>;
        const slug = file.replace(/\.mdx$/, "");
        const groupKey = deriveGroupKey(slug);

        return {
          slug,
          title: frontmatter.title ?? slug,
          description: frontmatter.description ?? "",
          category: frontmatter.category,
          order: frontmatter.order,
          tags: frontmatter.tags ?? [],
          updatedAt: frontmatter.updatedAt,
          source: content,
          segments: extractSegments(content),
          groupKey,
          groupLabel: toGroupLabel(groupKey),
        } satisfies DocEntry;
      }),
  );

  return docs.sort(sortDocs);
}

export async function getDocBySlug(slug: string) {
  const docs = await getAllDocs();
  return docs.find((doc) => doc.slug === slug) ?? null;
}

export async function getDocsNavigation(slug: string) {
  const docs = await getAllDocs();
  const currentIndex = docs.findIndex((doc) => doc.slug === slug);

  return {
    docs,
    previous: currentIndex > 0 ? docs[currentIndex - 1] : null,
    next: currentIndex >= 0 && currentIndex < docs.length - 1 ? docs[currentIndex + 1] : null,
  };
}
