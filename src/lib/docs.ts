import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { DocArticle, DocArticleMeta } from "@/types/content";

const DOCS_DIR = path.join(process.cwd(), "src", "content", "docs");

export function getAllDocsMeta(): DocArticleMeta[] {
  if (!fs.existsSync(DOCS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(DOCS_DIR)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  const items: DocArticleMeta[] = files.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/i, "");
    const raw = fs.readFileSync(path.join(DOCS_DIR, filename), "utf8");
    const { data } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      category: String(data.category ?? "Panduan"),
      order: typeof data.order === "number" ? data.order : 999,
      updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    };
  });

  return items.sort((a, b) => a.order - b.order);
}

export function getDocBySlug(slug: string): DocArticle | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (!safeSlug || safeSlug !== slug) return null;

  const mdPath = path.join(DOCS_DIR, `${safeSlug}.md`);
  if (!fs.existsSync(mdPath)) {
    return null;
  }

  const raw = fs.readFileSync(mdPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug: safeSlug,
    title: String(data.title ?? safeSlug),
    description: String(data.description ?? ""),
    category: String(data.category ?? "Panduan"),
    order: typeof data.order === "number" ? data.order : 999,
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    content,
  };
}

export function getAdjacentDocs(slug: string): {
  prev: DocArticleMeta | null;
  next: DocArticleMeta | null;
} {
  const all = getAllDocsMeta();
  const idx = all.findIndex((doc) => doc.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
