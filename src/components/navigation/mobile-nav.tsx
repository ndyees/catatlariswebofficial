"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Download, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { PrimaryButton } from "@/components/shared/button";
import {
  GITHUB_CONFIG,
  PRIMARY_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
} from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Buka menu navigasi"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFFFF] text-[#542A18] transition-colors hover:bg-[#FFF0D8] md:hidden cursor-pointer"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#32190E]/35 backdrop-blur-[2px] data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l border-[#E9DED1] bg-[#FFFCF7] p-5 shadow-warm-lg data-[state=open]:animate-drawer-in data-[state=closed]:animate-drawer-out"
        >
          <div className="flex items-center justify-between border-b border-[#E9DED1] pb-4">
            <Dialog.Title asChild>
              <Link href="/" onClick={() => setOpen(false)}>
                <BrandLogo size={32} />
              </Link>
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup menu navigasi"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-[#E9DED1] bg-[#FFFFFF] text-[#542A18] hover:bg-[#FFF0D8] cursor-pointer"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav
            aria-label="Navigasi seluler utama"
            className="flex flex-1 flex-col gap-1 overflow-y-auto py-4"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#FFF0D8] font-semibold text-[#542A18]"
                      : "text-[#78695F] hover:bg-[#FFF0D8]/60 hover:text-[#542A18]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="my-3 h-px bg-[#E9DED1]" />

            {SECONDARY_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-sm transition-colors",
                    active
                      ? "bg-[#FFF0D8] font-medium text-[#542A18]"
                      : "text-[#78695F] hover:bg-[#FFF0D8]/60 hover:text-[#542A18]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href={GITHUB_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-between rounded-xl px-3.5 py-2 text-sm text-[#78695F] transition-colors hover:bg-[#FFF0D8]/60 hover:text-[#542A18]"
            >
              <span>Repositori GitHub</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="border-t border-[#E9DED1] pt-4">
            <PrimaryButton asChild className="w-full" size="md">
              <Link href="/download">
                <Download aria-hidden="true" />
                <span>Download Gratis</span>
              </Link>
            </PrimaryButton>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
