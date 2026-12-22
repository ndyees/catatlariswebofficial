"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCT_SCREENSHOTS } from "@/config/screenshots";
import { cn } from "@/lib/utils";

interface ScreenshotGalleryProps {
  className?: string;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    filter: "blur(2px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    filter: "blur(2px)",
  }),
};

export function ScreenshotGallery({ className }: ScreenshotGalleryProps) {
  const [[activeIndex, direction], setPage] = React.useState<[number, number]>([
    0, 0,
  ]);

  if (PRODUCT_SCREENSHOTS.length === 0) {
    return null;
  }

  const active = PRODUCT_SCREENSHOTS[activeIndex] ?? PRODUCT_SCREENSHOTS[0];

  const goTo = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    const dir = nextIndex > activeIndex ? 1 : -1;
    setPage([nextIndex, dir]);
  };

  const handlePrev = () => {
    const next =
      activeIndex === 0 ? PRODUCT_SCREENSHOTS.length - 1 : activeIndex - 1;
    setPage([next, -1]);
  };

  const handleNext = () => {
    const next =
      activeIndex === PRODUCT_SCREENSHOTS.length - 1 ? 0 : activeIndex + 1;
    setPage([next, 1]);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 45;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <div
      className={cn(
        "rounded-3xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-md sm:p-8 lg:p-10",
        className
      )}
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Swipeable framed real mobile screenshot */}
        <div className="flex flex-col items-center justify-center gap-2.5 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-[#32190E] bg-[#FFFCF7] shadow-warm-lg touch-pan-y">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={active.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 360, damping: 32 },
                  opacity: { duration: 0.2 },
                  filter: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  sizes="(max-width: 640px) 250px, 270px"
                  className="pointer-events-none h-auto w-[245px] select-none sm:w-[265px]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="text-[11px] text-[#78695F]">
            Geser layar ke kiri/kanan atau pilih modul
          </span>
        </div>

        {/* Details & animated module selector */}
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
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] transition-[transform,border-color,background-color] duration-150 hover:border-[#C77A36] hover:bg-[#FFF0D8]/60 active:scale-95 cursor-pointer"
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
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] transition-[transform,border-color,background-color] duration-150 hover:border-[#C77A36] hover:bg-[#FFF0D8]/60 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-2"
              >
                <h3 className="font-[family-name:var(--font-plus-jakarta-sans)] text-2xl font-bold text-[#542A18]">
                  {active.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#78695F] sm:text-base">
                  {active.caption}
                </p>
              </motion.div>
            </AnimatePresence>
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
                    onClick={() => goTo(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative isolate rounded-xl border px-3 py-2 text-left text-xs font-medium transition-[transform,border-color,color] duration-150 active:scale-[0.98] cursor-pointer",
                      isSelected
                        ? "border-[#542A18] text-[#FFFCF7]"
                        : "border-[#E9DED1] bg-[#FFFCF7] text-[#542A18] hover:border-[#C77A36] hover:bg-[#FFF0D8]/60"
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="gallery-active-module"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 z-0 rounded-[11px] bg-[#542A18] shadow-warm-sm"
                      />
                    ) : null}
                    <span className="relative z-10">{shot.module}</span>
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
