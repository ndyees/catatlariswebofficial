import Link from "next/link";
import { Download, BookOpen } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";

interface CtaSectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaSection({
  headline = "Mulai Kelola Usahamu dengan Lebih Baik.",
  description = "Unduh Catat Laris secara gratis untuk Windows, Android, dan iOS. Tanpa langganan bulanan, tetap berjalan lancar meski tanpa koneksi internet.",
  primaryLabel = "Download Catat Laris Gratis",
  primaryHref = "/download",
  secondaryLabel = "Baca Dokumentasi",
  secondaryHref = "/docs",
}: CtaSectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#542A18]/15 bg-[#542A18] px-6 py-12 text-[#FFFCF7] shadow-warm-lg sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#C77A36]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-[#87451F]/40 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="font-[family-name:var(--font-plus-jakarta-sans)] text-2xl font-bold tracking-tight text-[#FFFCF7] sm:text-3xl lg:text-4xl text-balance">
                {headline}
              </h2>
              <p className="text-base leading-relaxed text-[#FFF0D8]/85 sm:text-lg text-pretty">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton
                asChild
                size="lg"
                className="bg-[#FFF0D8] text-[#542A18] hover:bg-[#FFFCF7]"
              >
                <Link href={primaryHref}>
                  <Download aria-hidden="true" />
                  <span>{primaryLabel}</span>
                </Link>
              </PrimaryButton>
              <SecondaryButton
                asChild
                size="lg"
                className="border-[#FFF0D8]/25 bg-transparent text-[#FFF0D8] hover:border-[#FFF0D8]/50 hover:bg-[#FFF0D8]/10"
              >
                <Link href={secondaryHref}>
                  <BookOpen aria-hidden="true" />
                  <span>{secondaryLabel}</span>
                </Link>
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
