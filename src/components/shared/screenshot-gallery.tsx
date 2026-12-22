"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCT_SCREENSHOTS } from "@/config/screenshots";
import { cn } from "@/lib/utils";

interface ScreenshotGalleryProps {
  className?: string;
}

export function ScreenshotGallery({ className }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);

  if (PRODUCT_SCREENSHOTS.length === 0) {
    return null;
  }

  const active = PRODUCT_SCREENSHOTS[activeIndex] ?? PRODUCT_SCREENSHOTS[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? PRODUCT_SCREENSHOTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === PRODUCT_SCREENSHOTS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      className={cn(
        "rounded-3xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-md sm:p-8 lg:p-10",
        className
      )}
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Framed real mobile screenshot */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-[#32190E] bg-[#FFFCF7] shadow-warm-lg">
            <Image
              key={active.id}
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(max-width: 640px) 250px, 270px"
              className="h-auto w-[245px] sm:w-[265px]"
            />
          </div>
        </div>

        {/* Details & selector */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex w-fit items-center rounded-full border border-[#E8D3B5] bg-[#FFF0D8] px-3 py-1 text-xs font-semibold text-[#87451F]">
                Modul {active.module}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Tangkapan layar sebelumnya"
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/60 cursor-pointer"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <span className="min-w-12 text-center font-mono text-xs text-[#78695F] tabular-nums">
                  {activeIndex + 1} / {PRODUCT_SCREENSHOTS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Tangkapan layar berikutnya"
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/60 cursor-pointer"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="font-[family-name:var(--font-plus-jakarta-sans)] text-2xl font-bold text-[#542A18]">
              {active.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#78695F] sm:text-base">
              {active.caption}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[#78695F]">
              Pilih layar aplikasi:
            </span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRODUCT_SCREENSHOTS.map((shot, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                      isSelected
                        ? "border-[#542A18] bg-[#542A18] text-[#FFFCF7] shadow-warm-sm"
                        : "border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] hover:border-[#C77A36] hover:bg-[#FFF0D8]/60"
                    )}
                  >
                    {shot.module}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
