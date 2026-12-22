"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { EmptyState } from "@/components/shared/empty-state";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/content/faq/faq-data";
import { cn } from "@/lib/utils";
import type { FaqCategoryId } from "@/types/content";

export function FaqBrowser() {
  const [selectedCategory, setSelectedCategory] = React.useState<
    FaqCategoryId | "semua"
  >("semua");
  const [query, setQuery] = React.useState("");

  const normalized = query.trim().toLowerCase();

  const filteredItems = React.useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "semua" || item.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, normalized]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="relative max-w-lg">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#78695F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan (misal: offline, IPA, backup, PIN)..."
            aria-label="Cari pertanyaan FAQ"
            className="h-11 w-full rounded-xl border border-[#E9DED1] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#542A18] placeholder:text-[#78695F]/75 shadow-warm-sm focus:border-[#C77A36] focus:outline-none"
          />
        </div>

        <div
          role="tablist"
          aria-label="Kategori FAQ"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "semua"}
            onClick={() => setSelectedCategory("semua")}
            className={cn(
              "relative isolate rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[transform,border-color,color] duration-150 active:scale-[0.97] cursor-pointer",
              selectedCategory === "semua"
                ? "border-[#542A18] text-[#FFFCF7]"
                : "border-[#E9DED1] bg-[#FFFFFF] text-[#78695F] hover:border-[#C77A36] hover:text-[#542A18]"
            )}
          >
            {selectedCategory === "semua" ? (
              <motion.span
                layoutId="faq-active-tab"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 z-0 rounded-full bg-[#542A18]"
              />
            ) : null}
            <span className="relative z-10">Semua ({FAQ_ITEMS.length})</span>
          </button>

          {FAQ_CATEGORIES.map((category) => {
            const count = FAQ_ITEMS.filter(
              (item) => item.category === category.id
            ).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "relative isolate rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[transform,border-color,color] duration-150 active:scale-[0.97] cursor-pointer",
                  active
                    ? "border-[#542A18] text-[#FFFCF7]"
                    : "border-[#E9DED1] bg-[#FFFFFF] text-[#78695F] hover:border-[#C77A36] hover:text-[#542A18]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="faq-active-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#542A18]"
                  />
                ) : null}
                <span className="relative z-10">
                  {category.label} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          title="Pertanyaan tidak ditemukan"
          description={`Tidak ada jawaban yang cocok dengan pencarian "${query}". Coba kata kunci lain atau pilih kategori Semua.`}
        />
      ) : selectedCategory === "semua" && !normalized ? (
        <div className="flex flex-col gap-10">
          {FAQ_CATEGORIES.map((category) => {
            const items = FAQ_ITEMS.filter((i) => i.category === category.id);
            if (items.length === 0) return null;
            return (
              <section key={category.id} aria-labelledby={`faq-cat-${category.id}`}>
                <div className="mb-4">
                  <h2
                    id={`faq-cat-${category.id}`}
                    className="text-lg font-bold text-[#542A18]"
                  >
                    {category.label}
                  </h2>
                  <p className="text-sm text-[#78695F]">{category.description}</p>
                </div>
                <FaqAccordion items={items} />
              </section>
            );
          })}
        </div>
      ) : (
        <FaqAccordion items={filteredItems} />
      )}
    </div>
  );
}
