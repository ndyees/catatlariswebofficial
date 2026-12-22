"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { motion } from "motion/react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { PrimaryButton } from "@/components/shared/button";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { PRIMARY_NAV_ITEMS } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9DED1]/90 bg-[#FFFCF7]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-xl transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77A36]"
        >
          <BrandLogo size={36} />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative isolate rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                  active
                    ? "font-semibold text-[#542A18]"
                    : "text-[#78695F] hover:text-[#542A18]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 z-0 rounded-lg bg-[#FFF0D8]"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:block">
            <PrimaryButton asChild size="sm">
              <Link href="/download">
                <Download aria-hidden="true" />
                <span>Download</span>
              </Link>
            </PrimaryButton>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
