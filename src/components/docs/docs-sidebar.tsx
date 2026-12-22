"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DocArticleMeta } from "@/types/content";

interface DocsSidebarProps {
  docs: DocArticleMeta[];
  activeSlug?: string;
}

export function DocsSidebar({ docs, activeSlug }: DocsSidebarProps) {
  const [query, setQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredDocs = normalizedQuery
    ? docs.filter(
        (doc) =>
          doc.title.toLowerCase().includes(normalizedQuery) ||
          doc.description.toLowerCase().includes(normalizedQuery) ||
          doc.category.toLowerCase().includes(normalizedQuery)
      )
    : docs;

  const grouped = React.useMemo(() => {
    const map = new Map<string, DocArticleMeta[]>();
    for (const doc of filteredDocs) {
      const existing = map.get(doc.category) ?? [];
      existing.push(doc);
      map.set(doc.category, existing);
    }
    return Array.from(map.entries());
  }, [filteredDocs]);

  const activeDoc = docs.find((d) => d.slug === activeSlug);

  const renderNavContent = () => (
    <div className="flex flex-col gap-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#78695F]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari topik panduan..."
          aria-label="Cari topik dokumentasi"
          className="h-10 w-full rounded-xl border border-[#E9DED1] bg-[#FFFFFF] pl-9 pr-3 text-sm text-[#542A18] placeholder:text-[#78695F]/75 focus:border-[#C77A36] focus:outline-none"
        />
      </div>

      {grouped.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#E8D3B5] p-3 text-xs text-[#78695F]">
          Tidak ada panduan yang cocok dengan &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {grouped.map(([category, items]) => (
            <div key={category} className="flex flex-col gap-1.5">
              <span className="px-2.5 text-xs font-semibold text-[#87451F]">
                {category}
              </span>
              <ul className="flex flex-col gap-0.5">
                {items.map((doc) => {
                  const isActive = doc.slug === activeSlug;
                  return (
                    <li key={doc.slug}>
                      <Link
                        href={`/docs/${doc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "block rounded-xl px-3 py-2 text-sm transition-colors",
                          isActive
                            ? "bg-[#FFF0D8] font-semibold text-[#542A18]"
                            : "text-[#78695F] hover:bg-[#FFF0D8]/50 hover:text-[#542A18]"
                        )}
                      >
                        {doc.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <aside aria-label="Navigasi dokumentasi" className="w-full lg:w-64 lg:shrink-0">
      {/* Mobile collapsible menu */}
      <div className="mb-6 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-4 shadow-warm-sm lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between gap-2 text-left text-sm font-semibold text-[#542A18] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="size-4 text-[#87451F]" aria-hidden="true" />
            <span>{activeDoc ? activeDoc.title : "Menu Dokumentasi"}</span>
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-[#87451F] transition-transform",
              mobileOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
        {mobileOpen ? (
          <div className="mt-4 border-t border-[#E9DED1] pt-4">
            {renderNavContent()}
          </div>
        ) : null}
      </div>

      {/* Desktop sticky sidebar */}
      <div className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 lg:block">
        {renderNavContent()}
      </div>
    </aside>
  );
}
