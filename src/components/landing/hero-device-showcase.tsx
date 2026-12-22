"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type PhoneSlot = 0 | 1 | 2;

const HERO_SCREENS = [
  {
    id: "kasir",
    label: "Kasir",
    src: "/screenshots/kasir.webp",
    alt: "Layar Kasir Catat Laris",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    src: "/screenshots/dashboard.webp",
    alt: "Layar Dashboard Catat Laris",
  },
  {
    id: "keuangan",
    label: "Keuangan",
    src: "/screenshots/keuangan.webp",
    alt: "Layar Keuangan Catat Laris",
  },
] as const;

export function HeroDeviceShowcase() {
  const [focused, setFocused] = React.useState<PhoneSlot>(1);

  return (
    <div className="relative mx-auto flex max-w-xl flex-col items-center justify-center gap-5 py-2">
      {/* Warm soft halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[#FFF0D8] opacity-80 blur-3xl"
      />

      {/* Interactive 3-phone fan */}
      <div className="relative flex min-h-[450px] w-full items-center justify-center sm:min-h-[500px]">
        {HERO_SCREENS.map((screen, index) => {
          const slot = index as PhoneSlot;
          const isCenter = focused === slot;
          // Relative position: -1 (left), 0 (center), +1 (right)
          let offset = slot - focused;
          if (offset === 2) offset = -1;
          if (offset === -2) offset = 1;

          return (
            <motion.button
              key={screen.id}
              type="button"
              onClick={() => setFocused(slot)}
              aria-label={`Tampilkan layar ${screen.label} di tengah`}
              aria-pressed={isCenter}
              initial={false}
              animate={{
                x: offset * 124,
                y: isCenter ? 0 : 18,
                scale: isCenter ? 1 : 0.84,
                rotate: offset * 4,
                opacity: isCenter ? 1 : 0.86,
                zIndex: isCenter ? 20 : 10,
              }}
              whileHover={
                isCenter
                  ? { y: -4 }
                  : { y: 10, scale: 0.88, opacity: 0.96 }
              }
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
              }}
              className={cn(
                "absolute overflow-hidden rounded-[2rem] border-[6px] border-[#32190E] bg-[#FFFCF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77A36] focus-visible:ring-offset-4 cursor-pointer",
                isCenter ? "shadow-warm-lg" : "hidden shadow-warm-md sm:block"
              )}
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                width={520}
                height={1125}
                priority
                sizes="(max-width: 640px) 235px, 235px"
                className="pointer-events-none h-auto w-[225px] select-none sm:w-[235px]"
              />
            </motion.button>
          );
        })}
      </div>

      {/* Interactive screen switcher pills */}
      <div
        role="group"
        aria-label="Pilih pratinjau layar Hero"
        className="relative z-20 inline-flex items-center gap-1 rounded-full border border-[#E9DED1] bg-[#FFFFFF]/90 p-1 shadow-warm-sm backdrop-blur-sm"
      >
        {HERO_SCREENS.map((screen, index) => {
          const slot = index as PhoneSlot;
          const active = focused === slot;
          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => setFocused(slot)}
              className={cn(
                "relative isolate rounded-full px-3.5 py-1 text-xs font-medium transition-colors duration-150 cursor-pointer",
                active ? "text-[#FFFCF7]" : "text-[#78695F] hover:text-[#542A18]"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="hero-phone-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 z-0 rounded-full bg-[#542A18]"
                />
              ) : null}
              <span className="relative z-10">{screen.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
